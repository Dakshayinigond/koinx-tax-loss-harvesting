# KoinX - Tax Loss Harvesting Assignment

A React-based Tax Loss Harvesting dashboard that allows users to simulate selling crypto holdings and view updated capital gains after harvesting.

## Live Demo

Add your deployed Vercel link here:

https://koinx-tax-loss-harvesting-tau.vercel.app/

## GitHub Repository

https://github.com/Dakshayinigond/koinx-tax-loss-harvesting

---

## Features

- Pre Harvesting Capital Gains Card
- After Harvesting Capital Gains Card
- Real-time tax calculations
- Holdings table with:
  - Asset details
  - Current price
  - Short-term gains
  - Long-term gains
  - Amount to sell
- Select individual holdings
- Select/Deselect All holdings
- View All / Show Less functionality
- Savings estimation message
- Human-readable currency formatting
- Hover tooltips for exact values
- Important Notes and Disclaimers section
- How It Works popup
- Dark dashboard UI

---

## Tech Stack

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- Mock APIs using Promise-based services
- Vite

---

## Project Structure

```text
src
│
├── components
│   ├── cards
│   │   ├── PreHarvestCard.jsx
│   │   └── AfterHarvestCard.jsx
│   │
│   └── table
│       └── HoldingsTable.jsx
│
├── data
│   ├── capitalGains.js
│   └── holdings.js
│
├── pages
│   └── Home.jsx
│
├── services
│   └── api.js
│
└── utils
    └── formatCurrency.js
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/koinx-tax-loss-harvesting.git
```

Move into the project:

```bash
cd koinx-tax-loss-harvesting
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

---

## Assumptions

- APIs are mocked using Promise-based services.
- Dummy crypto holdings data is used for demonstration purposes.
- Tax calculations are simulated based on the provided assignment requirements.
- Savings shown are estimates and intended for educational purposes.

---

## Future Improvements

- Sorting functionality
- Pagination for holdings table
- API integration with real crypto market data
- Enhanced mobile responsiveness
- Unit testing

---

## Author

Dakshayini Gond

MCA Student | Full Stack Developer
