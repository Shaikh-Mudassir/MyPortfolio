# Mohammed Mudassir — Portfolio

A clean, minimal React.js + Tailwind CSS portfolio website.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation
```bash
npm install
```

### Run locally
```bash
npm start
```
Opens at http://localhost:3000

### Build for production
```bash
npm run build
```
Creates an optimized build in the `build/` folder.

---

## 📝 Customisation

All your personal data lives in **`src/data.js`**. Edit it to:
- Add projects (fill in the `projects` array)
- Update resume link (`resumeLink`)
- Change any bio or experience details

---

## ☁️ Deployment Options

### Option 1: Vercel (Recommended — Free)
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Vercel auto-detects React → click **Deploy**
4. Done! Live in ~1 minute.

### Option 2: Netlify (Free)
1. Go to [netlify.com](https://netlify.com) → Add new site → Deploy manually
2. Run `npm run build` locally
3. Drag & drop the `build/` folder into Netlify
4. Live instantly!

### Option 3: GitHub Pages
```bash
npm install --save-dev gh-pages
```
Add to `package.json`:
```json
"homepage": "https://shaikh-Mudassir.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```
Then run:
```bash
npm run deploy
```

---

## 🗂 Project Structure
```
src/
├── components/
│   ├── Navbar.js
│   ├── Hero.js
│   ├── About.js
│   ├── Skills.js
│   ├── Experience.js
│   ├── Projects.js
│   ├── Contact.js
│   └── Footer.js
├── hooks/
│   └── useInView.js   ← scroll animation hook
├── data.js            ← ALL your content lives here
├── App.js
└── index.css
```

---

## ➕ Adding Projects

In `src/data.js`, add items to the `projects` array:

```js
export const projects = [
  {
    name: "My Cool App",
    description: "A brief description of what it does.",
    stack: ["React", "Node.js", "PostgreSQL"],
    github: "https://github.com/shaikh-Mudassir/cool-app",
    live: "https://cool-app.vercel.app",
    icon: "🚀",
  },
];
```
