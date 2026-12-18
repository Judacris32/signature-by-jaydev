# Signature: Portfolio Template

A clean, fast portfolio website for designers, developers, freelancers and consultants.
Built with **Next.js 14**, **TypeScript**, **Tailwind CSS** and **Framer Motion** by [JayDev Stack](https://www.jaydevstack.com).

You don't need to be an expert to use it. **All of your text, projects and settings live in one file**, so most people only ever edit that file and swap the images.

---

## What's inside

| Page | What it shows |
|---|---|
| **Home** | Full-screen photo hero (or a split layout, your choice), a "trusted by" strip, a scroll-lit statement, stacked project cards, an image ribbon, photo service cards, experience, testimonials and a contact banner |
| **Work** | All your projects with category filters |
| **Case study** | One page per project: summary, challenge, approach, gallery, results and a link to the next project |
| **About** | Photo banner, your story, skills, tools, experience, education and how you work |
| **Contact** | Big email with a copy button, social links, "what happens next" and FAQs |
| **404** | A friendly "page not found" page |

**Built in:** cinematic photo banners on every page · two hero layouts · light and dark mode · 4 accent colour presets · film-grain and glow details · magnetic buttons and a reading-progress line · smooth animations (they switch off automatically for visitors who prefer reduced motion) · fully responsive, phone first · SEO titles, descriptions, share image and sitemap · accessible markup and keyboard support.

---

## 1. Get it running on your computer

You need **Node.js 18.17 or newer**. Download the "LTS" version from [nodejs.org](https://nodejs.org) if you don't have it.

1. Unzip the template and open the folder in your code editor (we recommend [VS Code](https://code.visualstudio.com)).
2. Open a terminal in that folder (in VS Code: **Terminal → New Terminal**).
3. Install everything:

   ```bash
   npm install
   ```

4. Start the site:

   ```bash
   npm run dev
   ```

5. Open **http://localhost:3000** in your browser. Any change you save shows up straight away.

---

## 2. Make it yours

### Your text, projects and settings
Open **`content/site.ts`**. It's split into numbered sections with notes:

1. **Theme**: light or dark by default, your accent colour, and whether to show the colour switcher
2. **You**: name, role, location, email, availability, CV link, photos, socials, menu links
3. **Home page**: headline, intro, stats, clients, services, experience, testimonials
4. **Projects**: everything for the Work page and each case study
5. **About page**
6. **Contact page**
7. **SEO**: the title and description search engines and social apps show

**Accent word tip:** wrap one word or phrase in stars to give it the italic accent style.
`'Designing *calm, useful* products'` → "Designing *calm, useful* products"

### Your photos
Replace the images and keep the same file names (or change the paths in `content/site.ts`):

| File | Where it shows | Best size |
|---|---|---|
| `public/images/site/hero.jpg` | Home hero background | Wide 16:9, about 2400 × 1350, with calm space for text |
| `public/images/site/banner-work.jpg`, `banner-about.jpg`, `banner-contact.jpg` | Top of the Work, About and Contact pages | Wide 16:9 |
| `public/images/site/cta.jpg` | Background of the "Let's work together" banner | Wide 16:9, darker photos work best |
| `public/images/site/service-*.jpg` | The four service cards | 4:3, about 1200 × 900 |
| `public/images/site/client-*.jpg` | Testimonial photos (optional, set `photo: ''` to show initials) | Square, 400 × 400 |
| `public/images/portrait/portrait.jpg` | Split hero layout | Vertical 4:5 |
| `public/images/portrait/at-work.jpg` | About page "My story" | Any, landscape works well |

Photos sit under a dark overlay, so text stays readable on any image.

### Browser tab icon
The little icon in the browser tab is **`app/icon.svg`**. Open it and change the letter `J` to your initial (and the colours if you like), or replace the file with your own `icon.svg` or `icon.png`.

### Hero layout
In `content/site.ts` → `hero.layout`:
- `'image'` (default): full-screen photo with the headline centred on top.
- `'split'`: text on the left and your portrait in a card on the right, with stats below.

### Your projects
1. Put your images in **`public/images/work/`**. For each project you need a **cover** (about 1800 × 1100 px) and **two gallery images** (about 1600 × 1200 px).
2. In `content/site.ts`, copy one project block, change the text and image paths, and give it a unique `slug`. The slug becomes the page address, e.g. `slug: 'my-app'` → `/work/my-app`.
3. Set `featured: true` on up to four projects to show them on the home page.
4. Add `liveUrl: 'https://…'` to show a "Visit live site" button on the case study.

To remove a project, delete its block. To remove a section such as the clients strip or testimonials, empty its list (`clients = []`).

### Colours
- Pick a preset in `content/site.ts` → `theme.accent`: `'indigo'`, `'emerald'`, `'coral'` or `'amber'`.
- Want your own colour? Open `app/globals.css`, copy a preset block (for example the `coral` lines) and change the numbers. They're RGB values, so `#E24A2F` becomes `226 74 47`.
- Set `showAccentSwitcher: false` before you launch, so visitors don't see the colour picker.

### Fonts
The template uses **Inter Tight** with **Instrument Serif** for the accent words. Both are free and load from the project itself (no Google request). To change them, swap the imports at the top of `app/globals.css` and the names in `tailwind.config.ts`.

---

## 3. Put it online (free with Vercel)

1. Create a free account at [github.com](https://github.com) and upload this folder as a new repository. GitHub Desktop makes this easy if you're new to Git.
2. Create a free account at [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New → Project**, pick your repository and click **Deploy**. No settings needed.
4. After a minute your site is live at an address like `your-name.vercel.app`.
5. **Custom domain:** in Vercel open your project → **Settings → Domains**, and add your domain. Vercel shows you exactly what to change at your domain provider.
6. Finally, set `siteUrl` in `content/site.ts` to your real address, so search engines and share previews use the right link.

Every time you push changes to GitHub, Vercel updates your site automatically.

---

## 4. Project structure

```
app/                  Pages (home, work, case study, about, contact, 404, SEO files)
components/
  home/               Home page sections
  layout/             Header, footer, theme toggle, accent switcher, contact banner
  ui/                 Buttons, headings, animations, icons, FAQ
  work/               Project card and filterable grid
content/site.ts       ← All your content and settings
lib/                  Small helpers
public/images/        Your photos and project images
```

Useful commands:

| Command | What it does |
|---|---|
| `npm run dev` | Run the site locally with live reload |
| `npm run build` | Build the production version (run this to check for errors before deploying) |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Check the code for problems |

---

## 5. Troubleshooting

- **`npm` is not recognised:** Node.js isn't installed, or the terminal was open before you installed it. Install Node.js, then open a new terminal.
- **A project page shows "404":** check that the project's `slug` uses only lowercase letters, numbers and dashes, and that you're visiting `/work/<that-slug>`.
- **An image doesn't show:** paths are case-sensitive on Vercel. `/images/work/Cover.jpg` and `/images/work/cover.jpg` are different files.
- **You replaced a photo but still see the old one:** stop the site, delete the `.next` folder, then run `npm run dev` again. Next.js keeps resized copies of images and reuses them when the file name stays the same.
- **The build fails after editing `site.ts`:** usually a missing comma, quote or bracket. The error message tells you the line number.

---

## Demo content

Jordan Hale, the clients, testimonials, numbers and projects in the demo are **fictional** and are there to show how the template looks when filled in. The project images are original mockups made for this template. The demo portrait photos are AI-generated. **Replace all of them with your own content before you publish**, and don't present the demo person or projects as your own work.

## Support

Questions or found a bug? Email **judacrisjudedev@gmail.com** with your Gumroad order email, and we'll help.
Made with care by **JayDev Stack** · [jaydevstack.com](https://www.jaydevstack.com)
