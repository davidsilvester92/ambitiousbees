# Ambitious Bees Website

The official website for **Ambitious Bees** — an inclusive SEN events company founded by David Silvester and Jennifer Frost.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- [Next.js 15](https://nextjs.org/) with App Router
- [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- TypeScript

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Theme colours, animations
│   ├── layout.tsx       # Root layout, fonts, metadata
│   └── page.tsx         # Home page
└── components/
    ├── Header.tsx       # Navigation
    ├── Hero.tsx         # Landing section
    ├── About.tsx        # David & Jennifer
    ├── Ethos.tsx        # Philosophy & values
    ├── Services.tsx     # SEN event offerings
    ├── Partnerships.tsx # Oaklands College & schools
    ├── Contact.tsx      # Contact form & social links
    └── Footer.tsx
```

## Customisation

Update placeholder contact details in `src/components/Contact.tsx` and social media links in `Contact.tsx` and `Footer.tsx` with your real URLs and email address.

## Deploy

Deploy easily on [Vercel](https://vercel.com):

```bash
npm run build
```

Or connect the repository to Vercel for automatic deployments on push.
