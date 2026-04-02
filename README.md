# Finance Dashboard

A responsive personal finance dashboard built with **Next.js**, featuring real-time transaction tracking, data visualizations, and role-based access control.

---

## Features

- **Transaction Management** — Add and edit transactions with amount, category, time, and type (income/expense)
- **Live Charts** — Balance trend (line chart) and spending breakdown (bar chart) powered by Recharts
- **Insights Panel** — Top spending category, average expense, total income, total expense, and current balance
- **Sort Transactions** — Sort transaction history by time or by amount
- **Role-Based Access** — Toggle between Admin (can manage transactions) and Viewer mode
- **Dark / Light Mode** — Smooth theme toggle with CSS variables
- **Entry Animation** — Full-screen GSAP intro animation on load
- **Fully Responsive** — Optimized for desktop, tablet, and mobile

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 | React framework |
| React 19 | UI library |
| GSAP | Entry animation |
| Recharts | Charts and data visualization |
| CSS Variables | Theming (dark/light mode) |
| Context API | Global state management |

---

## Getting Started

### Prerequisites
- Node.js v18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/finance-dashboard.git

# Navigate into the project
cd finance-dashboard

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
finance-dashboard/
├── app/
│   ├── ContextAPI/
│   │   └── Tools.js          # Global state (transactions, role)
│   ├── Components/
│   │   ├── Nav.js            # Navbar + transaction manager
│   │   ├── Container.js      # Charts + insights + transaction list
│   │   └── Entry.js          # GSAP entry animation
│   ├── Dashboard/
│   │   └── page.js           # Main dashboard page
│   └── globals.css           # Global styles + theming
├── public/
├── package.json
└── README.md
```

---

## Transaction Format

Each transaction object follows this structure:

```javascript
{
  tno: 1,                      // Transaction number
  time: "12:30:00",            // Time (HH:MM:SS)
  amount: 5000,                // Amount in ₹
  category: "Freelance work",  // Category label
  type: 1                      // 1 = Income, 0 = Expense
}
```

---

## Author

Made by **Your Name**  
[GitHub](https://github.com/your-username) • [LinkedIn](https://linkedin.com/in/your-profile)