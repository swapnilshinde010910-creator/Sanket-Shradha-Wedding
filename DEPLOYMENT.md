# Deployment Guide — संकेत ❤ श्रद्धा Wedding Invitation

This project is 100% static (HTML/CSS/JS only), so it can be hosted almost anywhere for free.
Below are the two most common paths: testing locally with **Live Server**, and publishing
publicly with **GitHub Pages**.

---

## A. Running locally with Live Server (for editing & testing)

1. Install [VS Code](https://code.visualstudio.com/) if you don't have it.
2. Install the **Live Server** extension (by Ritwick Dey) from the Extensions panel.
3. Open the `Sanket-Shradha-Wedding` folder in VS Code (`File → Open Folder…`).
4. Right-click `index.html` in the file explorer → **Open with Live Server**.
5. Your default browser opens automatically at a local address such as
   `http://127.0.0.1:5500/index.html`. Any edit you save updates the page instantly.

This is the best way to preview changes before sharing the site with guests.

---

## B. Publishing for free with GitHub Pages

GitHub Pages gives you a free public link like
`https://your-username.github.io/Sanket-Shradha-Wedding/` that you can send to guests.

### Step 1 — Create a GitHub account
Sign up at [github.com](https://github.com) if you don't already have an account.

### Step 2 — Create a new repository
1. Click the **+** icon (top-right) → **New repository**.
2. Name it `Sanket-Shradha-Wedding` (or anything you like).
3. Set visibility to **Public**.
4. Do **not** initialize with a README (you already have one) — leave all checkboxes unchecked.
5. Click **Create repository**.

### Step 3 — Upload the project files
**Option 1 — Web upload (no command line needed):**
1. On your new repository's page, click **uploading an existing file**.
2. Drag the entire contents of the `Sanket-Shradha-Wedding` folder into the browser window
   (select all files and folders and drop them in — keep the folder structure intact).
3. Scroll down, add a commit message like "Initial upload", and click **Commit changes**.

**Option 2 — Git command line:**
```bash
cd Sanket-Shradha-Wedding
git init
git add .
git commit -m "Initial upload"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/Sanket-Shradha-Wedding.git
git push -u origin main
```

### Step 4 — Enable GitHub Pages
1. In your repository, go to **Settings** → **Pages** (left sidebar).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, choose `main` and folder `/ (root)`, then click **Save**.
4. Wait 1–2 minutes. GitHub will show a green banner with your live URL:
   `https://YOUR-USERNAME.github.io/Sanket-Shradha-Wedding/`

### Step 5 — Share the link
Send `https://YOUR-USERNAME.github.io/Sanket-Shradha-Wedding/` to your guests via WhatsApp,
SMS, or email. It works on any phone or computer with a browser — no app installation needed.

---

## C. Other free hosting options

Any static host works equally well. A few popular alternatives:

- **Netlify** — drag-and-drop the project folder at [app.netlify.com/drop](https://app.netlify.com/drop) for an instant live link.
- **Vercel** — import the GitHub repository at [vercel.com/new](https://vercel.com/new) for automatic deploys.
- **Cloudflare Pages** — connect your GitHub repository at [pages.cloudflare.com](https://pages.cloudflare.com).

All three give you a free HTTPS link within a couple of minutes.

---

## D. Custom domain (optional)

If you own a domain (e.g. `sanketandshraddha.com`), you can point it at GitHub Pages, Netlify,
or Vercel:
1. Add a `CNAME` DNS record pointing to your host's provided address (each host shows this in
   its dashboard under "Custom domain").
2. Enter your domain in the host's **Custom domain** settings.
3. Wait for DNS to propagate (a few minutes to a few hours) — your invitation is then live at
   your own domain with a free SSL certificate.

---

## E. Before you share the link — final checklist

- [ ] Replaced all 7 placeholder photos in `images/` with real photos
- [ ] Replaced `assets/music/dhaga.mp3` with the real song
- [ ] Checked names, dates, parents' names, venue, and phone number in `index.html`
- [ ] Updated `WEDDING_DATE` in `script.js` if the ceremony time changes
- [ ] Tested the Google Maps button opens the correct location
- [ ] Opened the site on an actual phone (not just desktop) to confirm it looks right
- [ ] Tested the "निमंत्रण उघडा" button starts the music as expected

Enjoy the wedding! 🎉
