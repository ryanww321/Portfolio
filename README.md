# Ryan Whitcomb's portfolio

The source for [ryan-whitcomb-portfolio.vercel.app](https://ryan-whitcomb-portfolio.vercel.app): a small, fast site about my work as a Salesforce solutions engineer. It covers Salesforce and Omnistudio delivery, plus modern web work with AI-assisted workflows.

## What's here

- A home page with a short guided flow that ends in matching work and a started email, then the work itself, experience and certifications
- A page for each employer and for the larger projects at `/work/[slug]`
- A one-page resume at `/resume.pdf`

## Built with

Next.js (App Router), React, TypeScript and Tailwind CSS, deployed on Vercel. Every page is static.

A few things the code takes care of:

- Light and dark themes follow the system setting in CSS alone, so there is no flash of the wrong theme.
- Pages work without JavaScript (only the guided flow needs it, and it hides itself), print in full, and respect reduced motion and high contrast settings.
- The Email links also copy the address, for visitors who have no mail app set up.
- Every page draws its own picture for link previews.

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
| Numbers, work cards and project pages | `data/projects.ts` |
| Drawings on the work cards | `components/work/Drawing.tsx` |
| Questions and answers in the guided flow | `data/guidedFlow.ts` |
| Employers and their pages | `data/workExperience.ts` |
| Certifications and education | `data/certifications.ts` |
| Colors and heading styles | `styles/globals.css` |
| Name, page title, contact links | `lib/site.ts` |
| Resume | `public/resume.pdf` |

Pushing to `master` deploys the site. Pull requests get their own preview link.

The HTML files, `style.css` and `Assets` folder at the top level are my 2020 bootcamp portfolio, kept from before this version. The current site doesn't use them.
