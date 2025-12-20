-- Customers table
CREATE TABLE IF NOT EXISTS customers (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  mobile TEXT,
  email TEXT,
  address TEXT,
  gstin TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Users table (CRM login users)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT CHECK (role IN ('ADMIN', 'STAFF')) NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Orders table (one customer interaction)
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  order_date DATE NOT NULL,
  order_type TEXT CHECK (order_type IN ('SALE', 'SERVICE', 'MIXED')) NOT NULL,
  remarks TEXT,
  status TEXT DEFAULT 'OPEN',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Order items table (Job Sheet entries)
CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id),
  category TEXT CHECK (category IN ('LAPTOP', 'SSD', 'RAM', 'SERVICE', 'ACCESSORY')) NOT NULL,
  description TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  product_sell_price NUMERIC(10,2) DEFAULT 0,
  service_sell_price NUMERIC(10,2) DEFAULT 0,
  product_cost NUMERIC(10,2) DEFAULT 0,
  service_cost NUMERIC(10,2) DEFAULT 0,
  remarks TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Invoices table (Non-GST & GST)
CREATE TABLE IF NOT EXISTS invoices (
  id SERIAL PRIMARY KEY,

  order_id INTEGER NOT NULL REFERENCES orders(id),

  invoice_number TEXT UNIQUE NOT NULL,
  invoice_date DATE NOT NULL,

  customer_name_snapshot TEXT NOT NULL,
  customer_address_snapshot TEXT,
  customer_mobile_snapshot TEXT,
  customer_email_snapshot TEXT,

  payment_terms TEXT,
  delivery_terms TEXT,
  internal_reference TEXT,

  tax_type TEXT CHECK (tax_type IN ('NON_GST', 'GST')) NOT NULL DEFAULT 'NON_GST',

  invoice_status TEXT CHECK (invoice_status IN ('PENDING', 'VALIDATED', 'GENERATED')) DEFAULT 'PENDING',
  invoice_email_status TEXT CHECK (invoice_email_status IN ('PENDING', 'SENT')) DEFAULT 'PENDING',

  cust_payment_status TEXT CHECK (cust_payment_status IN ('PENDING','COMPLETED')) DEFAULT 'PENDING',

  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Invoice items table (line items inside invoice)
CREATE TABLE IF NOT EXISTS invoice_items (
  id SERIAL PRIMARY KEY,

  invoice_id INTEGER NOT NULL REFERENCES invoices(id),

  description TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_rate NUMERIC(10,2) NOT NULL,

  discount_percent NUMERIC(5,2) DEFAULT 0,
  discount_amount NUMERIC(5,2) DEFAULT 0,

  hsn_sac TEXT,
  tax_rate NUMERIC(5,2) DEFAULT 0,

  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

