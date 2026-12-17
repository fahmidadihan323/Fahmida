# Fahmida Begum — Portfolio Website

React + Vite + Tailwind CSS + Framer Motion + Lucide + React Router.

## 1. Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production files in /dist
npm run preview    # test the production build locally
```
Needs Node.js 18+.

## 2. Folder structure
```
public/            profile.png, logo.svg, robots.txt, sitemap.xml, projects/ (put project images here)
src/config/site.js          email, WhatsApp, Drive link, CV, certificate, hidden services
src/config/socialLinks.js   every social platform has its own URL
src/data/projects.js        portfolio projects + testimonials
src/data/content.js         ALL text, English + Bangla
src/components/             one file per section
src/pages/                  Home, NotFound (404)
```

## 3. Things you MUST do before going live
1. **Logo** – `public/logo.svg` is only a placeholder monogram. Replace it with your real logo (same file name, or edit `logo` in `site.js`). It is also the favicon.
2. **Portfolio images** – the Google Drive folder could not be opened or inspected, so the 6 projects are labeled placeholders.
   - Download your best work from Drive, save as .jpg/.webp (about 1200px wide) into `public/projects/`.
   - Edit `src/data/projects.js`: set `image: '/projects/your-file.jpg'`, a real `title`, `category`, optional `description` and `link`.
   - Delete placeholders you do not need. The "View Full Portfolio on Google Drive" button already works.
   - Make sure the Drive folder sharing is "Anyone with the link can view".
3. **Contact form** – create a free form at formspree.io, then put its URL in `.env` as `VITE_FORM_ENDPOINT`. Without it the form shows "not connected yet" (it never pretends to send). Email and WhatsApp buttons work without it.
4. **Site address** – set `VITE_SITE_URL` in `.env` and replace `your-domain.com` in `public/robots.txt` and `public/sitemap.xml`.
5. **Photo size** – `public/profile.png` is ~1.8 MB. Compress it (e.g. squoosh.app) to a ~200 KB .webp/.jpg and update `profileImage` in `site.js`.
6. **Website Development service** – confirm you want to offer it. To hide it: `hiddenServices: ['s7']` in `site.js`.
7. **Certificate / CV** – put files in `public/` and set `certificateImage` / `cvFile` in `site.js`. The CV button appears only when set.
8. **Experience** – the site says "Working since 2022" (no year count) until you confirm the timeline.

## 4. Updating
- Social links: `src/config/socialLinks.js` (empty url = hidden). Behance uses a palette icon because Lucide has no Behance logo.
- Testimonials: add real ones to `testimonials` in `src/data/projects.js`; the section is hidden while empty.
- Blog: currently labeled sample topics, no fake articles.
- Text/Bangla: `src/data/content.js`.

## 5. Deploy
Netlify / Vercel / Cloudflare Pages: build command `npm run build`, output `dist`. SPA rewrites are included (`vercel.json`, `public/_redirects`) so the custom 404 works. Add the `.env` values in the host's environment-variable settings.

## 6. Optional analytics
Set `VITE_PLAUSIBLE_DOMAIN=your-domain.com` (Plausible). Empty = no analytics.
