# LaptoBoost CRM Design Guidelines

## Design Approach

**Selected Approach**: Design System (Productivity Application)  
**Primary References**: Linear, Notion, Asana - modern business tools with clean interfaces  
**Rationale**: This is a utility-focused business application where efficiency, data density, and consistent patterns drive user success. Clean, professional aesthetics support productivity without visual distraction.

## Core Design Principles

1. **Information Clarity**: Dense data displayed with clear hierarchy and scannable layouts
2. **Operational Efficiency**: Quick access to common tasks, minimal clicks to core functions
3. **Professional Polish**: Clean, trustworthy aesthetic appropriate for business operations
4. **Responsive Density**: Adaptive layouts that work on desktop (primary) and tablets

## Typography System

**Font Families** (via Google Fonts):
- Primary: Inter (400, 500, 600, 700) - UI text, data, forms
- Monospace: JetBrains Mono (400, 500) - invoice numbers, SKUs, IDs

**Type Scale**:
- Page Titles: text-2xl font-semibold
- Section Headers: text-lg font-semibold
- Table Headers: text-sm font-medium uppercase tracking-wide
- Body/Data: text-sm font-normal
- Labels: text-xs font-medium uppercase tracking-wide
- Metadata: text-xs

## Layout System

**Spacing Primitives**: Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16
- Component padding: p-4 to p-6
- Section spacing: space-y-6 to space-y-8
- Card gaps: gap-4 to gap-6
- Table cell padding: px-4 py-3

**Grid Structure**:
- Main app: Fixed sidebar (w-64) + fluid content area
- Dashboard: 12-column grid for metric cards (3-4 cards per row on desktop)
- Data tables: Full-width with horizontal scroll on smaller viewports
- Forms: Two-column layouts (md:grid-cols-2) for efficiency

## Component Library

### Navigation
**Sidebar Navigation** (Primary):
- Fixed left sidebar (w-64)
- Logo/company name at top
- Icon + label navigation items
- Active state indicators (border-l-4)
- Collapsible sections for: Customers, Inventory, Invoices, Warranties, Reports

**Top Bar**:
- Breadcrumb navigation
- Global search (expanding input)
- Quick action button (+ New)
- User profile dropdown

### Dashboard Components
**Metric Cards**:
- Grid layout (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Card structure: Label, Large number, Trend indicator, Timeframe
- Height: Auto with py-6 padding

**Recent Activity Feed**:
- List layout with avatars/icons
- Timestamp on right
- Action descriptions

**Inventory Alerts**:
- Table format with severity indicators
- Product name, current stock, threshold

### Data Tables
**Structure**:
- Sticky header row
- Alternating row backgrounds (hover states)
- Right-aligned numeric columns
- Action column (right-most) with icon buttons
- Pagination at bottom
- Per-page selector (10/25/50/100)

**Table Features**:
- Sortable columns (header click)
- Column filters (dropdown/search)
- Bulk selection checkboxes
- Row actions menu (three-dot icon)

### Forms & Inputs
**Layout**:
- Two-column grid (md:grid-cols-2) for efficiency
- Full-width for textareas and complex inputs
- Grouped related fields with subtle dividers

**Input Components**:
- Text inputs: border, rounded-md, px-3 py-2
- Dropdowns: Custom styled selects with chevron icons
- Date pickers: Calendar popup interface
- Number spinners: For quantities
- Search inputs: Icon prefix, clear button suffix

**Labels**: 
- Above inputs: text-sm font-medium mb-1
- Required field indicators

### Modals & Overlays
**Invoice Generation Modal**:
- Large modal (max-w-4xl)
- Two-section layout: Product selection left, Invoice preview right
- Sticky footer with actions

**Customer/Product Forms**:
- Medium modal (max-w-2xl)
- Scrollable content
- Fixed header and footer

### Cards & Containers
**Product Cards** (Inventory):
- Image thumbnail (square, 64px or 80px)
- Product name, SKU, category
- Stock quantity with status badge
- Price and quick actions

**Customer Cards**:
- Contact info layout
- Purchase summary metrics
- Last interaction timestamp

### Status Indicators
**Badges**:
- Warranty status: Active, Expiring Soon, Expired
- Stock levels: In Stock, Low Stock, Out of Stock
- Invoice status: Paid, Pending, Overdue
- Rounded-full, px-2.5 py-0.5, text-xs

### Buttons & Actions
**Primary Actions**: Solid backgrounds, rounded-md, px-4 py-2
**Secondary Actions**: Outlined style, same padding
**Icon Buttons**: Square (w-8 h-8), rounded hover states
**Danger Actions**: Used sparingly for deletions

## Icons
**Library**: Heroicons (via CDN)
**Usage**:
- Navigation: 20px icons
- Table actions: 16px icons
- Status indicators: 16px icons
- Buttons with text: 20px left-aligned

## Responsive Behavior

**Desktop (lg+)**: Full sidebar, multi-column grids, expanded tables
**Tablet (md)**: Collapsible sidebar, 2-column grids, scrollable tables
**Mobile (base)**: Hidden sidebar (hamburger menu), single column, card-based lists

## Animation Guidelines
**Minimal Use**:
- Sidebar collapse/expand: 200ms ease
- Dropdown menus: 150ms fade-in
- Modal overlays: 200ms fade + scale
- No scroll animations or complex transitions

## Key Screens Layout

**Dashboard**: 4 metric cards top, 2-column layout below (Recent Activity + Inventory Alerts)
**Customers List**: Data table with search bar, filters, bulk actions toolbar
**Customer Detail**: Header with contact info, tabbed interface (Details, Purchases, Invoices, Warranty), timeline
**Inventory**: Grid/table toggle, category filters, stock level filters, search
**Invoice Generator**: Multi-step interface - customer selection, product selection, preview, finalize
**Warranty Management**: Calendar view + list view toggle, expiration filters

## Professional Polish
- Consistent 8px spacing rhythm throughout
- Subtle shadows on elevated elements (shadow-sm to shadow-md)
- Rounded corners: rounded-md for most elements
- Clear visual hierarchy through size and weight, not color alone
- Generous whitespace in forms and data displays