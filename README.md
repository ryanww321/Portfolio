# Ryan Whitcomb's portfolio

The source for [ryan-whitcomb-portfolio.vercel.app](https://ryan-whitcomb-portfolio.vercel.app): a small, fast site about my work as a Salesforce solutions engineer. It covers Salesforce and Omnistudio delivery, plus modern web work with AI-assisted workflows.

## What's here

- A home page with selected engagements, experience and certifications
- A page for each role at `/work/[slug]`
- A one-page resume at `/resume.pdf`

## Built with

Next.js (App Router), React, TypeScript and Tailwind CSS, deployed on Vercel. Every page is static.

A few things the code takes care of:

- Light and dark themes follow the system setting in CSS alone, so there is no flash of the wrong theme.
- Pages work without JavaScript, print in full, and respect reduced motion and high contrast settings.
- The Email links also copy the address, for visitors who have no mail app set up.

## Run it locally

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. `npm run lint` checks the code and `npm run build` makes the production build.

## Update the content

| To change | Edit |
| --- | --- |
| Headline and introduction | `components/home/Hero.tsx` |
| Numbers and engagement cards | `data/highlights.ts` |
| Roles and their pages | `data/workExperience.ts` |
| Certifications | `data/certifications.ts` |
| Name, page title, contact links | `lib/site.ts` |
| Resume | `public/resume.pdf` |

Pushing to `master` deploys the site. Pull requests get their own preview link.

The HTML files, `style.css` and `Assets` folder at the top level are my 2020 bootcamp portfolio, kept from before this version. The current site doesn't use them.
