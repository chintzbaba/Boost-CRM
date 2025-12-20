require('dotenv').config();
const express = require('express');
const pool = require('./db');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());

/* ===============================
   BILLING CALCULATION (GLOBAL)
   =============================== */
function calculateLineTotal(item) {
  const quantity = Number(item.quantity);
  const unitRate = Number(item.unit_rate);
  const discountPercent = Number(item.discount_percent || 0);

  const gross = quantity * unitRate;
  const discount = (gross * discountPercent) / 100;

  return Number((gross - discount).toFixed(2));
}

/* ===============================
   HEALTH CHECK
   =============================== */
app.get('/health', (req, res) => {
  res.send({ status: 'LaptoBoost CRM backend running' });
});

/* ===============================
   CUSTOMERS
   =============================== */
app.get('/customers', async (req, res) => {
  const result = await pool.query('SELECT * FROM customers');
  res.json(result.rows);
});

/* ===============================
   ORDERS
   =============================== */
app.post('/orders', async (req, res) => {
  const { customer_id, order_date, order_type, remarks } = req.body;

  const result = await pool.query(
    `INSERT INTO orders (customer_id, order_date, order_type, remarks)
     VALUES ($1,$2,$3,$4)
     RETURNING *`,
    [customer_id, order_date, order_type, remarks]
  );

  res.json(result.rows[0]);
});

/* ===============================
   ORDER ITEMS (JOB SHEET)
   =============================== */
app.post('/orders/:orderId/items', async (req, res) => {
  const { orderId } = req.params;
  const {
    category,
    description,
    quantity,
    product_sell_price,
    service_sell_price,
    product_cost,
    service_cost,
    remarks
  } = req.body;

  const result = await pool.query(
    `INSERT INTO order_items
     (order_id, category, description, quantity,
      product_sell_price, service_sell_price,
      product_cost, service_cost, remarks)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
     RETURNING *`,
    [
      orderId,
      category,
      description,
      quantity,
      product_sell_price,
      service_sell_price,
      product_cost,
      service_cost,
      remarks
    ]
  );

  res.json(result.rows[0]);
});

/* ===============================
   CREATE INVOICE
   =============================== */
app.post('/invoices', async (req, res) => {
  const { order_id, invoice_number, invoice_date, payment_terms, delivery_terms } = req.body;

  const orderResult = await pool.query(
    `SELECT o.*, c.name, c.address, c.mobile, c.email
     FROM orders o
     JOIN customers c ON o.customer_id = c.id
     WHERE o.id = $1`,
    [order_id]
  );

  if (orderResult.rows.length === 0) {
    return res.status(404).send('Order not found');
  }

  const o = orderResult.rows[0];

  const invoice = await pool.query(
    `INSERT INTO invoices
     (order_id, invoice_number, invoice_date,
      customer_name_snapshot, customer_address_snapshot,
      customer_mobile_snapshot, customer_email_snapshot,
      payment_terms, delivery_terms, invoice_status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'PENDING')
     RETURNING *`,
    [
      order_id,
      invoice_number,
      invoice_date,
      o.name,
      o.address,
      o.mobile,
      o.email,
      payment_terms,
      delivery_terms
    ]
  );

  res.json(invoice.rows[0]);
});

/* ===============================
   INVOICE ITEMS (LOCKED BY STATUS)
   =============================== */
app.post('/invoices/:id/items', async (req, res) => {
  const { id } = req.params;
  const { description, quantity, unit_rate, discount_percent } = req.body;

  const inv = await pool.query(
    'SELECT invoice_status FROM invoices WHERE id = $1',
    [id]
  );

  if (inv.rows.length === 0) {
    return res.status(404).send('Invoice not found');
  }

  if (inv.rows[0].invoice_status !== 'PENDING') {
    return res.status(400).send('Invoice items can only be added when invoice is PENDING');
  }

  const result = await pool.query(
    `INSERT INTO invoice_items
     (invoice_id, description, quantity, unit_rate, discount_percent)
     VALUES ($1,$2,$3,$4,$5)
     RETURNING *`,
    [id, description, quantity, unit_rate, discount_percent || 0]
  );

  res.json(result.rows[0]);
});

/* ===============================
   VALIDATE & GENERATE INVOICE
   =============================== */
app.post('/invoices/:id/validate', async (req, res) => {
  await pool.query(
    `UPDATE invoices SET invoice_status = 'VALIDATED' WHERE id = $1`,
    [req.params.id]
  );
  res.send({ message: 'Invoice validated' });
});

app.post('/invoices/:id/generate', async (req, res) => {
  await pool.query(
    `UPDATE invoices SET invoice_status = 'GENERATED' WHERE id = $1`,
    [req.params.id]
  );
  res.send({ message: 'Invoice generated' });
});

/* ===============================
   PDF GENERATION
   =============================== */
function generateInvoicePDF(invoice, items) {
  const safeNumber = invoice.invoice_number.replace(/[\/\\]/g, '-');
  const dir = path.join(__dirname, 'invoices');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);

  const filePath = path.join(dir, `${safeNumber}.pdf`);
  const doc = new PDFDocument({ margin: 50 });
  doc.pipe(fs.createWriteStream(filePath));

  doc.fontSize(18).text('LaptoBoost Invoice', { align: 'center' }).moveDown();
  doc.fontSize(10)
     .text(`Invoice Number: ${invoice.invoice_number}`)
     .text(`Invoice Date: ${invoice.invoice_date}`)
     .moveDown();

  doc.text(`Billed To: ${invoice.customer_name_snapshot}`).moveDown();

  const headerY = doc.y;
  doc.text('Description', 50, headerY);
  doc.text('Qty', 300, headerY);
  doc.text('Rate', 350, headerY);
  doc.text('Total', 450, headerY);

  let y = headerY + 20;
  let grandTotal = 0;

  items.forEach(item => {
    const lineTotal = calculateLineTotal(item);
    grandTotal += lineTotal;

    doc.text(item.description, 50, y);
    doc.text(item.quantity, 300, y);
    doc.text(Number(item.unit_rate).toFixed(2), 350, y);
    doc.text(lineTotal.toFixed(2), 450, y);

    y += 20;
  });

  doc.moveTo(350, y + 5).lineTo(500, y + 5).stroke();
  doc.text(`Grand Total: ₹ ${grandTotal.toFixed(2)}`, 350, y + 15);

  doc.end();
  return filePath;
}

/* ===============================
   DOWNLOAD PDF
   =============================== */
app.get('/invoices/:id/pdf', async (req, res) => {
  const inv = await pool.query(
    'SELECT * FROM invoices WHERE id = $1',
    [req.params.id]
  );

  if (inv.rows.length === 0) {
    return res.status(404).send('Invoice not found');
  }

  if (inv.rows[0].invoice_status !== 'GENERATED') {
    return res.status(400).send('Invoice must be GENERATED before PDF download');
  }

  const items = await pool.query(
    'SELECT * FROM invoice_items WHERE invoice_id = $1',
    [req.params.id]
  );

  const filePath = generateInvoicePDF(inv.rows[0], items.rows);
  res.download(filePath);
});

/* ===============================
   START SERVER
   =============================== */
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
