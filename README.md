# Manisha Bose — Portfolio

Personal portfolio built with Next.js (App Router), React, TypeScript and Tailwind CSS v4.

## Features

- Light, dark and system themes (`next-themes`)
- Home, Experience, Projects and Blog pages
- Blog posts and project write-ups authored in MDX
- Live LeetCode and GitHub activity (cached, with a fallback if the APIs fail)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## Environment variables

Copy the example file and fill it in:

```bash
cp .env.example .env.local
```

| Variable | Purpose |
| --- | --- |
| `GITHUB_TOKEN` | Optional. Read-only GitHub token used for the contribution heatmap. Without it, the GitHub activity is hidden. |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Optional. Website ID from Umami Cloud. Without it, the Umami script is not loaded. |

## Editing content

| What | Where |
| --- | --- |
| Name, links, hero text, quote | `src/data/profile.ts` |
| Experience | `src/data/experience.ts` |
| Education, skills | `src/data/education.ts`, `src/data/skills.ts` |
| Projects (metadata) | `src/data/projects.ts` |
| Project screenshots | `public/projects/<slug>.png` |
| Project write-ups | `src/content/projects/<slug>.mdx` |
| Blog index (metadata) | `src/data/blogs.ts` |
| Blog posts | `src/content/blogs/<slug>.mdx` |
| LeetCode fallback numbers | `src/data/leetcode-fallback.ts` |

Adding a blog post or project needs two steps: add the entry in the data file, then create the MDX file with the same slug.

## Deploy

Deploy on [Vercel](https://vercel.com/new) and set the environment variables in the project settings.
