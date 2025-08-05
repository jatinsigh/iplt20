````markdown
# IPL T20 Live Dashboard

A responsive dashboard for IPL T20 matches with real-time data, statistics, and visualizations.

**Live Demo:** [ipl-dashboard-gamma.vercel.app](https://ipl-dashboard-gamma.vercel.app/)

---

## 🎯 About
This project provides live tracking of IPL T20 matches, including:
- **Live Scores** with automated updates
- **Points Table** displaying team standings
- **Full Match Schedule** with dates, times, and venues
- **Team Performance** charts (run rates, head-to-head stats)
- **Historical Data** visualizations for analysis

Data is scraped in real time using Puppeteer and served via Next.js App Router.

---

## 🚀 Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styles:** Tailwind CSS
- **Data Scraping:** Puppeteer
- **Charts:** Recharts
- **Deployment:** Vercel

---

## 🛠️ Getting Started

### Prerequisites
- Node.js v18+ and npm
- (Optional) Docker, if you prefer containerized scraping jobs

### 1. Clone the repository
```bash
git clone https://github.com/jatinsigh/iplt20.git
cd iplt20
````

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```bash
touch .env.local
```

Add the following:

```env
# If true, uses dummy data instead of live scraping
USE_DUMMY_DATA=true
```

### 4. Run in development mode

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build & Run for production

```bash
npm run build
npm start
```
---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/YourFeature`
3. Commit your changes: `git commit -m "feat: add YourFeature"`
4. Push to your branch: `git push origin feature/YourFeature`
5. Open a Pull Request and describe your changes.

---

## 📄 License

[MIT License](./LICENSE)

```
```
