# Deploying Ambitious Bees to ambitiousbees.co.uk

Squarespace **cannot host** a custom Next.js website — it only hosts Squarespace-built sites.  
Your domain can stay registered/managed in Squarespace; you point it at **Vercel** (free, built for Next.js).

---

## Overview

1. Put your code on **GitHub**
2. Deploy on **Vercel** (connects to GitHub)
3. Add **ambitiousbees.co.uk** in Vercel
4. Update **DNS in Squarespace** to point to Vercel

After DNS updates (usually 5 minutes–48 hours), visitors to **https://ambitiousbees.co.uk** will see this site.

---

## Step 1 — GitHub

### 1a. Create a repository

1. Go to [github.com/new](https://github.com/new)
2. Name it e.g. `ambitious-bees`
3. Leave it **empty** (no README)
4. Create the repository

### 1b. Push your code

In a terminal, from this folder (`D:\AmbitiousBees`):

```bash
git init
git add .
git commit -m "Initial Ambitious Bees website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ambitious-bees.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## Step 2 — Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up (use **Continue with GitHub**)
2. Click **Add New… → Project**
3. Import your `ambitious-bees` repository
4. Vercel detects Next.js automatically — click **Deploy**
5. Wait ~2 minutes. You’ll get a free URL like `ambitious-bees.vercel.app` — test that first

---

## Step 3 — Add your domain in Vercel

1. In Vercel: open your project → **Settings → Domains**
2. Add:
   - `ambitiousbees.co.uk`
   - `www.ambitiousbees.co.uk`
3. Vercel shows the **DNS records** you need. Keep that page open.

Typical records Vercel asks for:

| Type  | Host / Name | Value              |
|-------|-------------|--------------------|
| **A** | `@`         | `76.76.21.21`      |
| **CNAME** | `www`   | `cname.vercel-dns.com` |

(Vercel may show slightly different values — **always use what Vercel shows you**.)

---

## Step 4 — Update DNS in Squarespace

1. Log in to **Squarespace**
2. **Settings → Domains → ambitiousbees.co.uk**
3. Open **DNS Settings** (or **Advanced Settings → DNS**)
4. **Remove or edit** old records that point to Squarespace hosting, for example:
   - A records pointing to Squarespace IPs
   - CNAME for `www` pointing to Squarespace (`ext-sq.squarespace.com` etc.)
5. **Add** the records from Vercel (Step 3)
6. Save

### If Squarespace won’t let you edit DNS

The domain may be fully locked to a Squarespace site. Options:

- **Disconnect** the domain from the old Squarespace site (domain stays yours)
- Or use **Use External Host** / **Connect Third-Party Domain** in Squarespace help

### SSL (HTTPS)

Vercel provides a free SSL certificate automatically once DNS is correct. No extra setup.

---

## Step 5 — Wait and verify

- DNS can take **5 minutes to 48 hours** (often under an hour)
- In Vercel → Domains, status should change to **Valid**
- Visit **https://ambitiousbees.co.uk** and **https://www.ambitiousbees.co.uk**

---

## What happens to your old Squarespace site?

Once DNS points to Vercel, the **old Squarespace website will no longer show** on that domain.  
You can:

- **Cancel** the Squarespace website subscription if you no longer need it
- **Keep** the domain in Squarespace (only DNS changes)
- **Keep** Squarespace for email if you use Google Workspace / Squarespace email on the same domain (don’t delete MX records unless you know you don’t need email)

---

## Updating the site later

After the first deploy, every `git push` to `main` on GitHub will **automatically** rebuild and publish the live site on Vercel.

```bash
git add .
git commit -m "Describe your change"
git push
```

---

## Need help?

- Vercel docs: [vercel.com/docs/domains](https://vercel.com/docs/domains)
- Squarespace DNS: [support.squarespace.com – DNS records](https://support.squarespace.com/hc/en-us/articles/205812378)

If you share your GitHub username, we can double-check the git commands for your repo name.
