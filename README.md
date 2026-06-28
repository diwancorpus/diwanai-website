# DiwanAI — Official Website

Landing page for **DiwanAI**, an Algerian AI startup providing enterprise LLM infrastructure for institutions.

## 🚀 Deploy to GitHub Pages (5 minutes)

### Step 1 — Create a GitHub repository

1. Go to [github.com](https://github.com) and sign in
2. Click **"New repository"** (top right, `+` button)
3. Name it exactly: `diwanai-website` (or `your-username.github.io` for a root domain)
4. Set to **Public**
5. Click **"Create repository"**

### Step 2 — Upload the files

In your new repository, click **"uploading an existing file"** and upload all four files:

```
index.html
style.css
script.js
logo.png
```

Commit directly to `main`.

### Step 3 — Enable GitHub Pages

1. Go to your repository **Settings** → **Pages** (left sidebar)
2. Under **Source**, select `Deploy from a branch`
3. Choose branch: `main`, folder: `/ (root)`
4. Click **Save**

Your site will be live at:
```
https://YOUR-USERNAME.github.io/diwanai-website/
```
(takes ~2 minutes to deploy)

---

## 📁 File structure

```
diwanai-website/
├── index.html      # Main page structure
├── style.css       # All styles and responsive layout
├── script.js       # Mobile menu, scroll reveal, contact form
└── logo.png        # DiwanAI logo (transparent background)
```

## ✏️ Customization

### Update contact email
In `script.js`, line 40 — replace `contact@diwanai.dz` with your actual email:
```js
window.location.href = `mailto:YOUR@EMAIL.com?subject=...`
```

### Add a real form backend
Replace the `mailto:` handler in `script.js` with a [Formspree](https://formspree.io) endpoint (free tier available):
```js
const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ org, email, domain, message })
});
```

### Custom domain
1. Buy a domain (e.g. `diwanai.dz` or `diwanai.ai`)
2. In GitHub Pages settings, add it under **Custom domain**
3. Update your DNS with your registrar per [GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

---

## 🛠️ Local preview

Open `index.html` directly in any browser — no build step required.

---

© 2025 DiwanAI · Tlemcen, Algeria
