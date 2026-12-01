# Frontend Interview Study Guide (built from this portfolio)

Each module: concepts → where it lives in this repo → interview Q&A → coding exercises → "explain your own code" prompts.

Modules: 1 App Router · 2 Rendering & caching · 3 React · 4 CSS/Tailwind · 5 Theming · 6 Performance · 7 SEO/analytics · 8 TypeScript/MDX · 9 Deploy/Git · 10 Accessibility · 11 JavaScript core · 12 DSA & machine-coding rounds · 13 System design & behavioural

## Broad topic map (what interviewers actually test)

| Area | Typical depth asked | Module |
|---|---|---|
| JavaScript core (closures, `this`, event loop, promises, prototypes) | Very high; also output-prediction questions | 11 |
| React (hooks, rendering, state, effects, perf) | Very high | 3 |
| Machine coding (build a component in 45-60 min) | High at product companies | 12 |
| DSA (arrays, strings, hashmaps, recursion, trees) | Medium-high | 12 |
| HTML/CSS/layout/responsive | High | 4 |
| Next.js / SSR / SSG / caching | High if the role is Next/React | 1, 2 |
| Performance and Web Vitals | Medium-high | 6 |
| TypeScript | Medium-high | 8 |
| Browser internals, networking, security (XSS, CSRF, CORS) | Medium | 11, 13 |
| Accessibility | Medium | 10 |
| Frontend system design | Medium (senior), light (junior) | 13 |
| Your own project walk-through | Always | every module's "explain your code" |

How to use: read a module, run every code snippet yourself, then close the file and answer the questions aloud.

---

## Module 1: Next.js App Router

### Concepts
- **File-system routing.** A folder under `src/app` is a URL segment; `page.tsx` makes it public. `[slug]` is a dynamic segment.
- **Layouts** (`layout.tsx`) wrap child routes, persist across navigation and don't re-render/re-mount. Root layout must render `<html>` and `<body>`.
- **Server Components by default.** They run on the server, ship no JS to the browser, and can read files/DB directly. Add `"use client"` only for state, effects, event handlers or browser APIs (e.g. `navbar.tsx`, theme toggle, copy-email).
- **Special files:** `not-found.tsx`, `loading.tsx`, `error.tsx` (must be a client component), `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`.
- **Metadata API:** static `export const metadata` or async `generateMetadata({ params })`. Title template `%s | Manisha Bose` in the root layout.
- **`generateStaticParams`:** tells Next which slugs to prerender at build time (SSG for dynamic routes).
- **`params` is a Promise** in recent Next versions, so you `await params`.
- **`next/link`** prefetches and does client-side navigation; **`notFound()`** renders the nearest `not-found.tsx` (404).

### Where in this repo
| Idea | File |
|---|---|
| Root layout, fonts, metadata, providers | `src/app/layout.tsx` |
| Dynamic route + static params + metadata | `src/app/blogs/[slug]/page.tsx`, `src/app/projects/[slug]/page.tsx` |
| Dynamic MDX import | `await import(`@/content/blogs/${slug}.mdx`)` in the blog page |
| Generated sitemap / robots | `src/app/sitemap.ts`, `src/app/robots.ts` |
| Generated social images | `src/app/**/opengraph-image.tsx`, `src/lib/og.tsx` |
| Custom 404 | `src/app/not-found.tsx` |
| Client component examples | `src/components/navbar.tsx`, `copy-email.tsx` |
| MDX + Cache Components config | `next.config.ts` |

### Interview Q&A
1. **Pages Router vs App Router?** App Router uses nested layouts, Server Components, streaming and colocated special files; Pages Router uses `getServerSideProps`/`getStaticProps` and every page is a client-hydrated component.
2. **Server vs Client Component?** Server: rendered on the server, zero client JS, direct data access, no hooks/state/events. Client: hydrated in browser, can use state, effects, event handlers, browser APIs. Client components can't import server components, but can receive them as `children`.
3. **Why mark `navbar.tsx` as `"use client"`?** It uses `useState`, `useEffect`, `usePathname`. Keep the boundary as low as possible to minimise JS.
4. **What does `generateStaticParams` do?** Returns the list of params to prerender at build. Result: static HTML per blog post, fast and CDN-cacheable.
5. **What if someone visits an unknown slug?** `getBlog(slug)` returns undefined → `notFound()` → 404 page.
6. **What is a layout and how does it differ from a template?** A layout persists and keeps state across navigations; a template re-mounts on each navigation.
7. **How do you do SEO per page?** `generateMetadata` using the fetched data, canonical URL, Open Graph, plus `sitemap.ts`/`robots.ts`.
8. **Why is `params` awaited?** It's async, so Next can start rendering the static shell before request data is known.
9. **How does client-side navigation work?** `<Link>` prefetches visible routes, then swaps the RSC payload without a full reload.
10. **What does `loading.tsx` do?** Wraps the route in `<Suspense>` automatically, showing a fallback while it streams.
11. **How are environment variables exposed?** Only `NEXT_PUBLIC_*` reach the browser (e.g. the Umami ID); others (e.g. `GITHUB_TOKEN`) stay server-only.
12. **Why wrap `BlogContent` in `<Suspense>`?** With Cache Components, awaiting request-time data (`params`) must happen inside a Suspense boundary so the rest of the page can be prerendered.

### Coding exercises
1. **Create a dynamic route** `/notes/[id]` that shows a note from an array, with a 404 for unknown ids.
```tsx
// app/notes/[id]/page.tsx
import { notFound } from "next/navigation";
const notes = [{ id: "1", text: "Hello" }];
export function generateStaticParams() { return notes.map((n) => ({ id: n.id })); }
export default async function Note({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const note = notes.find((n) => n.id === id);
  if (!note) notFound();
  return <p>{note.text}</p>;
}
```
2. **Client component with state** (a counter). Must start with `"use client"`.
```tsx
"use client";
import { useState } from "react";
export function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN((c) => c + 1)}>Clicked {n}</button>;
}
```
3. **Route handler (API)**: `app/api/hello/route.ts` → `export async function GET() { return Response.json({ ok: true }); }`
4. **Server component fetching data** directly: `const res = await fetch(url); const data = await res.json();` inside an `async` component. No `useEffect` needed.
5. **Redirect and middleware (proxy)** basics: `redirect("/login")` from `next/navigation` in a server component.

### Explain-your-own-code prompts
- Walk through what happens, step by step, when a user opens `/blogs/some-slug` (build time vs request time).
- Why is `dynamicParams = false` not used here? (Incompatible with Cache Components; `notFound()` is used instead.)
- Why did OG images load fonts with `fs.readFile` rather than `fetch(new URL(...))`?

---

## Module 2: Rendering strategies and caching

### Concepts
- **CSR** (client-side rendering): the browser gets an empty shell + JS and builds the UI. Slow first paint, poor SEO unless crawlers run JS.
- **SSR** (server-side rendering): HTML built per request. Fresh data, slower TTFB.
- **SSG** (static site generation): HTML built once at build time, served from a CDN. Fastest. This is most of your portfolio.
- **ISR** (incremental static regeneration): static page that is rebuilt in the background after a time or on demand.
- **Streaming + Suspense:** send the static shell immediately, stream slow parts later.
- **Hydration:** React attaches event handlers to server HTML. A **hydration mismatch** happens when server and client output differ (classic cause: `new Date()`, `window`, `localStorage` or `Math.random()` in render).
- **PPR / Cache Components** (`cacheComponents: true` in this repo): a page is a static shell plus dynamic holes. Anything that reads request data or uses I/O/time must either live in `<Suspense>` (dynamic, streamed) or in a `"use cache"` scope (cached and prerendered).
- **`"use cache"`**: caches a function/component result (with optional lifetime via `cacheLife`). Arguments become cache keys.
- **RSC payload:** the serialised React tree the server sends for client navigation.

### Where in this repo
- `src/lib/leetcode.ts`: `fetchLeetcodeStats` is `"use cache"`, throws on failure; `getLeetcodeStats` catches and returns `leetcodeFallback`.
- `src/components/footer.tsx`: year via `new Date()` inside a `"use cache"` scope.
- `src/lib/og.tsx`: `loadFonts()` cached, so OG routes stay static.
- `src/app/blogs/[slug]/page.tsx`: `<Suspense>` around awaited `params`.

### The LeetCode zeros bug (great interview story)
A transient fetch failure returned a fallback of zeros. Because the function was cached, the *bad fallback was cached*. Fix: the cached function **throws** on failure (errors are not cached), and an outer uncached wrapper catches and uses the fallback. **Lesson:** never cache a failure result.

### Interview Q&A
1. **CSR vs SSR vs SSG vs ISR?** (see above) Give one use case each: dashboard (CSR), personalised feed (SSR), blog/portfolio (SSG), product catalogue (ISR).
2. **What is hydration? What causes mismatches?** Attaching JS to server HTML; mismatches from non-deterministic render output. Fix with `useEffect`, `suppressHydrationWarning` (for known cases like theme class), or by making the value identical on both sides.
3. **What is streaming?** Sending HTML in chunks so the user sees content early; enabled by Suspense boundaries.
4. **What is `<Suspense>` for?** Declares a loading fallback for a part of the tree that is async or lazy.
5. **What is PPR?** Static shell prerendered + dynamic parts streamed into holes in the same response.
6. **Why did `new Date()` break the build here?** With Cache Components, time-based values are "dynamic"; prerendering requires them to be inside `"use cache"` or `<Suspense>`.
7. **Difference between caching on the server, CDN and browser?** Server: data/function cache. CDN: full responses at the edge. Browser: HTTP cache / memory.
8. **How do you invalidate a cache?** Time-based (`cacheLife`), tag-based (`revalidateTag`), path-based (`revalidatePath`).
9. **What is the Next.js "Data Cache" vs "Full Route Cache"?** Older model: fetch results cached vs rendered HTML/RSC cached. Cache Components replaces this with explicit `"use cache"`.
10. **Why SSG for a portfolio?** Content rarely changes, fastest TTFB, CDN, great SEO, cheap.
11. **How would you show live data (GitHub stats) without slowing the page?** Cache with a lifetime, stream it in Suspense, and always provide a fallback.

### Coding exercises
1. Fix a hydration bug:
```tsx
// BAD: differs between server and client
<p>{new Date().toLocaleTimeString()}</p>
// GOOD
const [t, setT] = useState<string>();
useEffect(() => setT(new Date().toLocaleTimeString()), []);
return <p>{t ?? "…"}</p>;
```
2. Write a fetch wrapper that retries 3 times, then returns a fallback:
```ts
async function withRetry<T>(fn: () => Promise<T>, fallback: T, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try { return await fn(); } catch {}
  }
  return fallback;
}
```
3. Implement a tiny in-memory cache with TTL (very common):
```ts
function memoTTL<A extends string, R>(fn: (a: A) => R, ttl: number) {
  const store = new Map<A, { v: R; exp: number }>();
  return (a: A) => {
    const hit = store.get(a);
    if (hit && hit.exp > Date.now()) return hit.v;
    const v = fn(a);
    store.set(a, { v, exp: Date.now() + ttl });
    return v;
  };
}
```

### Explain-your-own-code prompts
- Why does the cached function throw instead of returning the fallback?
- Which of your pages are static and which have dynamic holes? How can you tell from the `next build` output (`○`, `●`, `◐`)?

---

## Module 3: React

### Concepts
- **Components, props, state.** UI = f(state). Props flow down; events flow up.
- **Rendering:** a state change re-runs the component function; React diffs the virtual tree against the previous one (**reconciliation**) and updates the DOM minimally. **Keys** identify list items across renders; use stable ids, not array indices when order can change.
- **`useState`:** state is a snapshot per render. Use the functional update (`setN(c => c+1)`) when the next value depends on the previous.
- **`useEffect`:** for synchronising with external systems (subscriptions, timers, DOM, fetch). Dependency array controls when it re-runs; return a cleanup function. Don't use it for values you can compute during render, or for responding to events.
- **`useRef`:** mutable box that does not trigger re-renders; DOM access.
- **`useMemo` / `useCallback` / `React.memo`:** avoid expensive recomputation or unnecessary child re-renders; measure first, don't sprinkle everywhere.
- **`useContext`:** pass data deep without prop drilling (theme provider is an example). All consumers re-render when the value changes.
- **`useReducer`:** complex state transitions.
- **`useId`, `useTransition`, `useDeferredValue`, `use`**: modern hooks for ids, non-urgent updates and reading promises/context.
- **Controlled vs uncontrolled inputs.**
- **Lifting state up, composition (`children`), custom hooks** (extract reusable stateful logic).
- **Rules of Hooks:** call only at the top level and only in components/hooks, so order is stable between renders.
- **Strict Mode** double-invokes render/effects in dev to surface impurities.
- **Error boundaries** catch render errors (`error.tsx` in Next).
- **React 19:** Server Components, Actions, `use`, `ref` as a prop, no `forwardRef` needed.

### Where in this repo
- `copy-email.tsx`: state for "Copied" feedback with a timeout (effect/cleanup).
- `navbar.tsx`: mobile menu state, `usePathname`, close menu on route change.
- `theme-toggle.tsx`: client component that must wait until mounted to avoid hydration mismatch.
- `heatmap.tsx`: derived data computed from props, list rendering with keys, tooltip positioning logic (`side(i,total)`).
- `theme-provider.tsx`: Context provider wrapping `next-themes`.

### Interview Q&A
1. **What is the virtual DOM and reconciliation?** An in-memory tree React diffs to compute minimal DOM updates.
2. **Why are keys needed? Why not index?** Identity across renders; index keys break state/animations on reorder/insert.
3. **`useEffect` vs `useLayoutEffect`?** Layout effect runs synchronously after DOM mutation, before paint; use for measuring.
4. **Dependency array: `[]`, omitted, `[a]`?** Once on mount; every render; when `a` changes.
5. **Stale closure problem?** An effect/callback captures old state values. Fix with deps, functional updates, or refs.
6. **When does a component re-render?** State change, parent re-render, context change (not props "changing" by itself).
7. **`useMemo` vs `useCallback` vs `React.memo`?** Memoise a value / a function / a component's output.
8. **Controlled vs uncontrolled?** React state owns the value vs the DOM owns it (`ref`/`defaultValue`).
9. **What is prop drilling and how to avoid it?** Context, composition, state libs.
10. **State vs ref?** State triggers renders; ref doesn't.
11. **Why can't hooks be in conditions?** React tracks hooks by call order.
12. **Server vs Client Components in React 19?** (see Module 1)
13. **How do you handle errors?** Error boundaries, try/catch for async, `error.tsx`.
14. **What is batching?** React groups multiple state updates into one render (automatic in 18+).
15. **How to optimise a slow list?** Virtualisation, memo, stable keys, move state down, `useDeferredValue`.
16. **How do you fetch data in React?** Server Components or `fetch` in effects with abort/cleanup; libraries like TanStack Query for caching.
17. **Why did the theme toggle need a `mounted` check?** The server doesn't know the saved theme, so rendering it before mount causes a mismatch.

### Coding exercises (practice until you can write them without help)
1. **Toggle + counter + input** (warm-up).
2. **Debounced search input** with custom hook:
```tsx
function useDebounce<T>(value: T, ms = 300) {
  const [d, setD] = useState(value);
  useEffect(() => { const id = setTimeout(() => setD(value), ms); return () => clearTimeout(id); }, [value, ms]);
  return d;
}
```
3. **`useFetch` hook** with loading/error and abort:
```tsx
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    fetch(url, { signal: ctrl.signal })
      .then((r) => { if (!r.ok) throw new Error(r.statusText); return r.json(); })
      .then(setData)
      .catch((e) => { if (e.name !== "AbortError") setError(e); })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [url]);
  return { data, error, loading };
}
```
4. **`useLocalStorage`**, **`usePrevious`**, **`useOnClickOutside`**, **`useToggle`**.
5. **Copy to clipboard with "Copied" reset** (your `copy-email`):
```tsx
const [copied, setCopied] = useState(false);
async function copy() {
  await navigator.clipboard.writeText(email);
  setCopied(true);
  setTimeout(() => setCopied(false), 1500);
}
```
6. **Todo list** (add, toggle, delete, filter, persist).
7. **Predict the output:**
```tsx
function App() {
  const [n, setN] = useState(0);
  function add() { setN(n + 1); setN(n + 1); setN(n + 1); } // results in 1, not 3
  function add2() { setN(c => c + 1); setN(c => c + 1); }   // results in 2
}
```
8. **Context example**: build `ThemeContext` with provider and a `useTheme` hook.

### Explain-your-own-code prompts
- Walk through `copy-email.tsx`: why `min-w-0 truncate`, and what happens if the component unmounts before the timeout?
- How does the heatmap compute rows/columns and tooltip side? Why keys by date?

---

## Module 4: HTML, CSS and Tailwind

### Concepts
- **Box model:** content + padding + border + margin. `box-sizing: border-box` (Tailwind default) includes padding/border in width.
- **Display:** `block`, `inline`, `inline-block`, `flex`, `grid`, `none`.
- **Position:** `static`, `relative`, `absolute` (relative to nearest positioned ancestor), `fixed` (viewport), `sticky` (your navbar: `sticky top-0`).
- **Flexbox:** one-dimensional. `justify-content` (main axis), `align-items` (cross axis), `flex-wrap`, `gap`, `flex: 1 1 0`.
  - **`min-width: auto` gotcha:** flex children refuse to shrink below content width. Fix with `min-w-0` (this caused your phone horizontal scroll with the email button).
- **Grid:** two-dimensional. `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))`.
- **Specificity:** inline > id > class/attr/pseudo-class > element. `!important` wins; avoid it.
- **Cascade, inheritance, custom properties:** `--background` defined on `:root`, overridden in `.dark`. `var(--x)`.
- **Units:** `px`, `rem` (root font size), `em`, `%`, `vw/vh`, `svh/dvh` (mobile browser bars; used in your hero `min-h-[calc(100svh-4rem)]`), `ch`, `clamp(min, preferred, max)` for fluid type (used in headings).
- **Responsive design:** mobile-first, viewport meta tag, breakpoints (`sm`, `md`, `lg`), media queries, container queries, fluid images.
- **Stacking context / `z-index`:** creates when position + z-index, opacity < 1, transform, etc.
- **Overflow:** `overflow-x: hidden` masks problems; find the offending element instead. Invisible absolutely positioned tooltips can still extend scrollable area (your heatmap bug).
- **Pseudo-classes/elements:** `:hover`, `:focus-visible`, `::before`, `::after`.
- **Transitions/animations:** prefer `transform`/`opacity` (GPU-friendly); respect `prefers-reduced-motion`.
- **Tailwind v4:** utility-first; config in CSS via `@theme`; variants (`hover:`, `md:`, `dark:`, `max-md:`); arbitrary values `w-[320px]`; `@import "tailwindcss"` first in the CSS file (why your `@import url()` error occurred: imports must precede other rules).
- **Semantic HTML:** `header`, `nav`, `main`, `section`, `article`, `footer`, `figure`, `button` vs `a`.

### Where in this repo
- `globals.css`: theme tokens, `:root` / dark variables.
- `copy-email.tsx`, `heatmap.tsx`, `activity-section.tsx`: mobile fixes.
- `hero.tsx`: `svh`, `clamp`.
- `layout.tsx`: fonts as CSS variables.

### Interview Q&A
1. **Box model, and what does `border-box` do?**
2. **`display: none` vs `visibility: hidden` vs `opacity: 0`?** Removed from layout / keeps space / keeps space and remains interactive.
3. **Flex vs grid; when each?** 1-D flows and alignment vs 2-D layouts.
4. **How do you centre a div?** `display:grid; place-items:center` or flex with `justify-center items-center`.
5. **`relative` vs `absolute` vs `fixed` vs `sticky`.**
6. **How does specificity work?** Calculate (inline, ids, classes, elements).
7. **`rem` vs `em` vs `px`?**
8. **What is a stacking context?**
9. **How do you make a site responsive?** Mobile-first, flexible units, breakpoints, fluid images, test at real widths.
10. **Why does a page scroll horizontally on mobile?** Something wider than the viewport: fixed widths, long unbreakable text, flex children without `min-w-0`, absolutely positioned elements, 100vw with scrollbars.
11. **`min-width: auto` in flex?** Explained above.
12. **CSS variables vs Sass variables?** Runtime and cascade-aware vs compile-time.
13. **How does dark mode work with CSS variables?** Swap variable values under a class or media query.
14. **Pros/cons of Tailwind?** Speed, consistency, small CSS vs verbose markup, learning curve.
15. **What is `em` in `<em>` vs CSS?** (semantic emphasis element vs unit).
16. **What causes layout shift (CLS)?** Images without dimensions, late fonts, injected content.
17. **`@media (prefers-color-scheme)` vs a class strategy?** System-only vs user-controllable.

### Coding exercises (typical in interviews)
1. **Centre a div** in 3 ways (flex, grid, absolute + transform).
2. **Holy-grail layout** (header, sidebar, main, footer) with grid:
```css
.layout { display: grid; grid-template: "h h" auto "s m" 1fr "f f" auto / 220px 1fr; min-height: 100vh; }
```
3. **Responsive card grid** with no media queries: `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem;`
4. **Pure-CSS dropdown / tooltip** (like your heatmap tooltip): `.cell:hover .tip { opacity: 1 }`.
5. **Sticky header + truncated text:** `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;` (needs `min-width: 0` in flex).
6. **Toggle switch / hamburger menu** with checkbox hack or state.
7. **Equal-height columns, aspect-ratio box (`aspect-ratio: 16/9`), CSS triangle, loading spinner (`@keyframes`).**
8. **Dark mode with variables:**
```css
:root { --bg: #e8e2d6; --fg: #1f1b16; }
.dark { --bg: #1d1a16; --fg: #ede6da; }
body { background: var(--bg); color: var(--fg); }
```

### Explain-your-own-code prompts
- Why did the email button overflow on phones, and exactly which classes fixed it?
- Why does the heatmap anchor tooltips left/centre/right?

---

## Module 5: Theming (dark / light / system)

### Concepts
- Three modes: `light`, `dark`, `system` (follows OS via `matchMedia("(prefers-color-scheme: dark)")`). Default here is `dark` with `enableSystem` kept.
- **`next-themes`** stores the choice in `localStorage`, sets a class (`dark`) on `<html>`, and injects a tiny blocking script before paint to **prevent the flash of wrong theme (FOUC)**.
- **Why `suppressHydrationWarning` on `<html>`:** the script changes the class before React hydrates, so the server HTML and client DOM differ intentionally.
- **Why the toggle waits for mount:** the server doesn't know the stored theme; rendering "selected" state before mount mismatches.
- **CSS variables** hold colours; switching class swaps values, so no component code changes.
- Tailwind `dark:` variant configured to the class strategy.
- `viewport.themeColor` colours the mobile browser bar.

### Where
`src/components/layout/theme-provider.tsx` (`defaultTheme="dark"`, `enableSystem`), `theme-toggle.tsx` (radiogroup), `globals.css`, `layout.tsx`.

### Q&A
1. **How do you implement dark mode?** CSS variables + class on root + persistence + system preference.
2. **How do you avoid the flash of the wrong theme?** Inline script that sets the class before first paint.
3. **`prefers-color-scheme` vs class?** Automatic only vs user override.
4. **Where do you store the preference? Trade-offs?** `localStorage` (client only, so needs the script), cookie (server can read it, so SSR can render correctly).
5. **How does "system" stay in sync?** Listen to the `change` event on the media query.
6. **Why is it a radiogroup for accessibility?** One selected option among exclusive choices; arrow-key semantics.

### Coding exercises
1. **Hand-rolled theme hook**:
```tsx
function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");
  useEffect(() => {
    const saved = localStorage.getItem("theme") as typeof theme | null;
    if (saved) setTheme(saved);
  }, []);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && mq.matches);
      document.documentElement.classList.toggle("dark", dark);
    };
    apply();
    localStorage.setItem("theme", theme);
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);
  return [theme, setTheme] as const;
}
```
2. Write the **inline no-flash script** (reads `localStorage`, falls back to `matchMedia`, sets class).

### Explain your code
- What happens on a first-time visitor with an OS in light mode? (Default `dark` applies because no saved value; the system option only applies when chosen.)

---

## Module 6: Performance and Web Vitals

### Concepts
- **Core Web Vitals:** **LCP** (largest contentful paint, aim < 2.5s), **INP** (interaction responsiveness, < 200ms), **CLS** (layout shift, < 0.1). Others: TTFB, FCP, TBT.
- **Critical rendering path:** HTML → DOM, CSS → CSSOM, render tree → layout → paint → composite. CSS and sync JS block rendering.
- **`next/image`:** resizes, serves modern formats (WebP/AVIF), lazy loads, reserves space (prevents CLS). Use `priority` for the LCP image (the console warned about the first project image).
- **`next/font`:** self-hosts fonts, no external request, `font-display: swap`, size-adjust reduces CLS. Preload warnings appear when fonts are preloaded but not used on that route.
- **Code splitting / lazy loading:** `dynamic()` / `React.lazy`; Server Components ship no JS.
- **Image compression:** your 1.5 MB PNG hurts LCP; convert/resize to WebP ~100-200 KB.
- **Caching:** immutable hashed assets, CDN, HTTP cache headers.
- **JS cost:** bundle size, third-party scripts (`next/script` strategies: `afterInteractive`, `lazyOnload`), hydration cost.
- **Rendering cost:** avoid layout thrash (reading then writing layout repeatedly), animate `transform`/`opacity`, `will-change` sparingly.
- **Measuring:** Lighthouse, Chrome DevTools Performance panel, WebPageTest, Vercel Speed Insights (real-user data), `next build` output sizes.
- **Debounce/throttle**, virtualisation, memoisation, `requestAnimationFrame`, `IntersectionObserver`.

### Q&A
1. **How would you improve LCP?** Optimise/prioritise the hero image, preload fonts, reduce server time (static/CDN), remove render-blocking resources.
2. **What causes CLS?** Images/ads without size, late-loading fonts, dynamic injected content.
3. **How does `next/image` help?** (above)
4. **Lazy loading: how and why?** Defer non-critical resources; `loading="lazy"`, dynamic imports, `IntersectionObserver`.
5. **`async` vs `defer` scripts?** Both download in parallel; async executes as soon as ready, defer executes after parsing in order.
6. **Debounce vs throttle?** Run after quiet period vs at most once per interval.
7. **What is tree shaking?** Removing unused exports at build (needs ES modules).
8. **Reflow vs repaint?** Layout recalculation vs redrawing pixels; reflow is costlier.
9. **What is a CDN?** Geographically distributed cache near users.
10. **Lab data vs field data?** Lighthouse (synthetic) vs real users (Speed Insights).
11. **How do you diagnose a slow page?** Measure, find the bottleneck (network, JS, render), fix the biggest first, re-measure.

### Coding exercises
1. **Debounce**:
```js
function debounce(fn, ms) {
  let t;
  return function (...args) { clearTimeout(t); t = setTimeout(() => fn.apply(this, args), ms); };
}
```
2. **Throttle**:
```js
function throttle(fn, ms) {
  let last = 0;
  return function (...args) { const now = Date.now(); if (now - last >= ms) { last = now; fn.apply(this, args); } };
}
```
3. **Lazy-load images with `IntersectionObserver`**:
```js
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.src = e.target.dataset.src; io.unobserve(e.target); } });
});
document.querySelectorAll("img[data-src]").forEach((img) => io.observe(img));
```
4. **Infinite scroll** with a sentinel element and observer.
5. **Memoise** (cache function results by arguments).

### Explain your code
- Which of your images/fonts affect LCP, and what did you do about them?
- Why is the OG image route static, and why does that matter for performance?

---

## Module 7: SEO, social previews and analytics

### Concepts
- **Metadata:** `<title>`, description, canonical URL (avoid duplicate-content), robots, `viewport`.
- **Open Graph / Twitter cards:** what WhatsApp, LinkedIn, X show. Needs absolute image URL (`metadataBase`), ideal 1200×630. Platforms **cache previews** (why WhatsApp showed the old one).
- **`opengraph-image.tsx`:** generates an image with `ImageResponse` (Satori converts JSX + a CSS subset to PNG; fonts must be TTF/WOFF, not WOFF2; only flexbox layout).
- **`sitemap.xml` and `robots.txt`:** discoverability; submit sitemap in **Google Search Console**; verify ownership (HTML file in `public/`).
- **Structured data (JSON-LD):** rich results (`Person`, `Article`).
- **Rendering and SEO:** crawlers prefer server-rendered HTML.
- **Analytics:** Vercel Web Analytics (privacy-friendly, country-level), Umami (self-serve, city-level data), Speed Insights (real-user vitals). Consider cookie/consent and privacy law (GDPR).
- **Env vars:** `NEXT_PUBLIC_` exposes to the browser; Umami ID is public, `GITHUB_TOKEN` is secret.

### Q&A
1. **How do you make a Next.js site SEO friendly?** SSR/SSG, metadata, semantic HTML, sitemap/robots, performance, canonical URLs, structured data.
2. **What are Open Graph tags?** Meta tags describing a page for link previews.
3. **What's a canonical URL?** Preferred URL for duplicate/similar pages.
4. **What does `robots.txt` do? Does it hide a page?** Requests crawlers to skip paths; it doesn't secure anything. Use `noindex`/auth to hide.
5. **Why did the OG image take time at first?** Generated on first request and then cached; making slug routes use `generateStaticParams` prerenders them at build.
6. **Why do crawlers dislike CSR-only pages?** Content absent from initial HTML; indexing is delayed/less reliable.
7. **How would you add analytics without hurting performance?** Load asynchronously (`next/script` `afterInteractive`), use lightweight scripts.

### Coding exercises
1. Add `generateMetadata` for a dynamic route (see your blog page).
2. Write `sitemap.ts` returning static + dynamic URLs:
```ts
export default function sitemap() {
  return [{ url: "https://example.com", lastModified: new Date() }, ...blogs.map((b) => ({ url: `https://example.com/blogs/${b.slug}` }))];
}
```
3. Inject JSON-LD:
```tsx
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: "Manisha Bose" }) }} />
```

### Explain your code
- Walk through how a WhatsApp link preview is produced from your site, and why changing the image later may not show immediately.

---

## Module 8: TypeScript, MDX and content architecture

### Concepts
- **TypeScript:** structural typing; `type` vs `interface`; unions and intersections; literal types; generics; `unknown` vs `any`; narrowing (`typeof`, `in`, discriminated unions); utility types (`Partial`, `Pick`, `Omit`, `Record`, `ReturnType`, `Awaited`); `as const`, `satisfies`; optional chaining/`??`; `strict` mode; type-only imports.
- **Typed data files:** `projects.ts`, `blogs.ts`, `experience.ts`, `profile.ts`. A single source of truth drives lists, pages, sitemap and OG images.
- **MDX:** Markdown + JSX. `@next/mdx` compiles `.mdx` to components; `mdx-components.tsx` maps `h1`, `p`, `code` etc. to your styled elements. Dynamic import by slug: `import(`@/content/blogs/${slug}.mdx`)`.
- **Path alias:** `@/` → `src/` via `tsconfig` `paths`.
- **Linting/formatting:** ESLint, `tsc --noEmit` for type checking (Next build also checks).

### Q&A
1. **`type` vs `interface`?** Interfaces extend/merge declaratively; types handle unions/mapped/conditional types. For objects they're mostly interchangeable.
2. **`any` vs `unknown` vs `never`?** Opt-out of checking / safe "must narrow" / impossible value.
3. **What are generics?** Type parameters for reuse: `function first<T>(a: T[]): T | undefined`.
4. **What is a discriminated union?** Union with a shared literal field to narrow (`kind: "a" | "b"`).
5. **Explain `Partial`, `Pick`, `Omit`, `Record`.**
6. **What does `as const` do?** Readonly literal types.
7. **`satisfies` vs type annotation?** Checks conformance without widening the inferred type.
8. **Why does TS not exist at runtime?** Erased at compile time; no runtime validation. Use Zod for API data.
9. **Optional chaining vs nullish coalescing?** `a?.b` short-circuits; `a ?? b` falls back only on null/undefined (not 0 or "").
10. **Why MDX for content?** Authors write Markdown but can embed components; content lives in files in Git.

### Coding exercises
1. Type a function `getBlog(slug)` returning `Blog | undefined`.
2. Implement a generic `groupBy<T, K extends string>(arr: T[], key: (t: T) => K): Record<K, T[]>`:
```ts
function groupBy<T, K extends string>(arr: T[], key: (t: T) => K) {
  return arr.reduce((acc, x) => { (acc[key(x)] ||= []).push(x); return acc; }, {} as Record<K, T[]>);
}
```
3. Make a type from an array: `type Slug = (typeof blogs)[number]["slug"]` (needs `as const`).
4. Narrow a union:
```ts
type Result = { ok: true; data: string } | { ok: false; error: string };
function show(r: Result) { return r.ok ? r.data : r.error; }
```

### Explain your code
- How do `blogs.ts`, the MDX file, the sitemap and the OG image connect for one blog post?

---

## Module 9: Deployment, Git and tooling

### Concepts
- **Vercel:** Git-connected CI/CD. Push to the production branch → build → deploy; other branches/PRs → preview URLs. Environment variables are set per environment and need a redeploy to take effect.
- **Project name ≠ repo.** The project name drives the `*.vercel.app` URL; the Git connection is separate (Settings → Git). (Your mix-up: Vercel created a *new* repo; fix was disconnecting and reconnecting to the right one.)
- **GitHub renames redirect** old URLs/remotes, but update with `git remote set-url origin <new>`.
- **Git essentials:** `clone`, `add`, `commit`, `push`, `pull`, `branch`, `merge` vs `rebase`, `stash`, `reset` (soft/mixed/hard), `revert`, `cherry-pick`, `log`, `diff`, conflicts, `.gitignore` (never commit secrets; `.env.example` documents vars).
- **Build pipeline:** install → lint → typecheck → test → build → deploy.
- **Package managers:** `package.json` vs lockfile; `dependencies` vs `devDependencies`; semver (`^` vs `~`).
- **Environment:** `NODE_ENV`, server vs public env vars, never expose secrets in client bundles.

### Q&A
1. **merge vs rebase?** Merge keeps history with a merge commit; rebase rewrites commits linearly (don't rebase shared branches).
2. **reset vs revert?** Reset moves the branch pointer (rewrites history); revert adds a new undo commit (safe for shared).
3. **What is CI/CD?** Automated test/build on each change; automated deployment.
4. **What's a preview deployment?** Per-branch/PR URL for review.
5. **How do you handle secrets?** Env vars in the host dashboard, `.gitignore`, rotate if leaked.
6. **What does `^1.2.3` mean?** Compatible with 1.x.x ≥ 1.2.3.
7. **How do you roll back a bad deploy?** Promote a previous deployment (Vercel) or revert the commit.
8. **How would you find which commit introduced a bug?** `git bisect`.

### Coding / hands-on
- Resolve a merge conflict; squash 3 commits with `git rebase -i`; undo the last commit but keep changes (`git reset --soft HEAD~1`).
- Write a GitHub Action running `npm ci && npm run lint && npx tsc --noEmit && npm run build`.

---

## Module 10: Accessibility (a11y)

### Concepts
- **Semantic HTML first**: landmarks (`header`, `nav`, `main`, `footer`), headings in order, `button` for actions, `a` for navigation, `label` for inputs.
- **ARIA:** use only when native HTML can't (`role="radiogroup"`, `aria-label`, `aria-expanded`, `aria-live` for the "Copied" status). First rule: no ARIA is better than bad ARIA.
- **Keyboard:** everything reachable with Tab, visible `:focus-visible` styles, logical order, no keyboard traps, skip link.
- **Contrast:** WCAG AA = 4.5:1 for body text (3:1 large). Check muted text in both themes.
- **Images:** meaningful `alt`; decorative `alt=""`.
- **Motion:** respect `prefers-reduced-motion`.
- **Touch targets** ≥ 44px (mobile).
- **Testing:** keyboard only, screen reader (VoiceOver), Lighthouse/axe.

### Q&A
1. **What is a11y and why care?** Usable by everyone; legal and SEO benefits.
2. **What is ARIA?** Attributes that expose semantics to assistive tech.
3. **`div` button vs `button`?** `button` gives focus, Enter/Space and role for free.
4. **How do you make a modal accessible?** Focus trap, return focus on close, `Escape` closes, `aria-modal`, label.
5. **What are WCAG levels?** A, AA, AAA; AA is the usual target.
6. **`alt` text rules?** Describe purpose, not "image of".
7. **`aria-live`?** Announces dynamic content changes (your "Copied" status).

### Coding exercises
1. Accessible toggle: `<button role="switch" aria-checked={on}>`.
2. Tabs component with arrow-key navigation.
3. Skip link: `<a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>`.
4. Accessible modal (focus trap + Escape).

---

## Module 11: JavaScript core (asked in almost every interview)

### Concepts
- **Types and coercion:** 7 primitives (`string, number, bigint, boolean, undefined, null, symbol`) + objects. `==` vs `===`. Truthy/falsy: `0, "", null, undefined, NaN, false`. `typeof null === "object"` (historic bug).
- **Scope and hoisting:** `var` is function-scoped and hoisted as `undefined`; `let/const` are block-scoped with a **temporal dead zone**. Function declarations are fully hoisted.
- **Closures:** a function remembers variables from where it was defined. Basis of module pattern, memoisation, debounce, React hooks.
- **`this`:** depends on how a function is called (method, plain call, `new`, `call/apply/bind`); arrow functions take `this` lexically.
- **Prototypes and classes:** objects link to a prototype; `class` is syntax over this. `new`, `Object.create`.
- **Event loop:** call stack → microtask queue (promises, `queueMicrotask`) → macrotask queue (`setTimeout`, I/O, events). Microtasks run completely before the next macrotask.
- **Async:** callbacks → promises → `async/await`. `Promise.all` (fail fast), `allSettled`, `race`, `any`. Always handle errors (`try/catch`, `.catch`).
- **Immutability and copying:** shallow (`{...o}`, `slice`) vs deep (`structuredClone`). Reference vs value semantics. React state must be updated immutably.
- **Array methods:** `map, filter, reduce, find, some, every, flat, flatMap, sort` (mutates, and default sort is lexicographic!), `splice` (mutates) vs `slice`.
- **ES6+:** destructuring, spread/rest, template literals, default params, modules, optional chaining, nullish coalescing, `Map/Set/WeakMap`, generators, iterators.
- **DOM and events:** bubbling vs capturing, **event delegation**, `preventDefault` vs `stopPropagation`, `addEventListener` options.
- **Browser storage:** cookies (sent to server, ~4KB), `localStorage` (persistent, sync, ~5MB), `sessionStorage` (per tab), IndexedDB.
- **Networking:** HTTP methods/status codes, `fetch`, CORS, caching headers, HTTP/2, REST vs GraphQL, WebSockets.
- **Security:** XSS (escape output, avoid `dangerouslySetInnerHTML`, CSP), CSRF (SameSite cookies, tokens), CORS (browser rule, the server must allow origins), `HttpOnly` cookies, never trust the client.
- **Modules:** ESM `import/export` vs CommonJS `require`.

### Q&A
1. **`var` vs `let` vs `const`?** Scope, hoisting, TDZ, reassignment.
2. **What is a closure? Give a use case.**
3. **Explain `this`.**
4. **`call`, `apply`, `bind`?** Invoke with `this` immediately (args list / array) vs return a bound function.
5. **Explain the event loop; microtask vs macrotask.**
6. **Promise vs async/await; how do you run requests in parallel?** `await Promise.all([...])`.
7. **What's event delegation?** One listener on a parent using `event.target`.
8. **Shallow vs deep copy?**
9. **`==` vs `===`?**
10. **What is hoisting?**
11. **What is a pure function?** Same input → same output, no side effects.
12. **Prototype chain?**
13. **`map` vs `forEach`?** `map` returns a new array.
14. **`null` vs `undefined`?** Intentional empty vs not assigned.
15. **What is CORS?**
16. **localStorage vs cookie?**
17. **What is XSS? How do you prevent it?**
18. **What is currying/memoisation/debouncing?**

### Output-prediction questions (practise! predict first, then run)
```js
console.log(1); setTimeout(() => console.log(2), 0); Promise.resolve().then(() => console.log(3)); console.log(4);
// 1 4 3 2

for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);   // 3 3 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0);   // 0 1 2

console.log(typeof null, [] + [], [] == false, 0.1 + 0.2 === 0.3); // object "" true false
console.log(a); var a = 1;   // undefined
console.log(b); let b = 1;   // ReferenceError (TDZ)

const o = { n: 1, f() { return this.n; }, g: () => this.n };
o.f(); // 1
o.g(); // undefined (arrow: lexical this)
const h = o.f; h(); // undefined (lost this)
```

### Coding exercises (must be able to write without looking)
1. **`debounce`, `throttle`** (Module 6).
2. **`Promise.all` polyfill**:
```js
function promiseAll(ps) {
  return new Promise((resolve, reject) => {
    const out = []; let done = 0;
    if (!ps.length) return resolve(out);
    ps.forEach((p, i) => Promise.resolve(p).then((v) => { out[i] = v; if (++done === ps.length) resolve(out); }, reject));
  });
}
```
3. **`bind` polyfill**, **`call/apply`**, **`map/filter/reduce` polyfills**:
```js
Array.prototype.myMap = function (cb, thisArg) {
  const out = []; for (let i = 0; i < this.length; i++) if (i in this) out[i] = cb.call(thisArg, this[i], i, this); return out;
};
Function.prototype.myBind = function (ctx, ...a) { const fn = this; return function (...b) { return fn.apply(ctx, [...a, ...b]); }; };
```
4. **Deep clone** (handle objects/arrays/dates), **deep equal**.
5. **Flatten nested array** (recursive and `reduce`), **flatten object**.
6. **Currying**: `curry(add)(1)(2)(3)`; **compose/pipe**.
7. **Memoise with a `Map`.**
8. **Event emitter** (`on`, `off`, `emit`, `once`).
9. **Promise-based retry / sleep / `async` pool with concurrency limit.**
10. **Implement your own `Promise`** (advanced).
11. **`once(fn)`**, **`groupBy`**, **`chunk`**, **`uniqueBy`**, **`getByPath(obj,"a.b[0].c")`**.
12. **LRU cache** (Map preserves insertion order):
```js
class LRU {
  constructor(n) { this.n = n; this.m = new Map(); }
  get(k) { if (!this.m.has(k)) return -1; const v = this.m.get(k); this.m.delete(k); this.m.set(k, v); return v; }
  put(k, v) { this.m.delete(k); this.m.set(k, v); if (this.m.size > this.n) this.m.delete(this.m.keys().next().value); }
}
```

---

## Module 12: DSA and machine-coding rounds

### DSA essentials for frontend roles
- **Arrays/strings:** two pointers, sliding window, prefix sums, sorting. Examples: two-sum, reverse string, palindrome, anagram, longest substring without repeats, max subarray (Kadane), merge intervals, rotate array, remove duplicates.
- **Hash maps/sets:** frequency counting, grouping, de-dup, caching.
- **Stack/queue:** valid parentheses, min stack, next greater element, implement queue with stacks.
- **Recursion/backtracking:** subsets, permutations, flatten, fibonacci with memo.
- **Linked lists:** reverse, detect cycle, merge two sorted lists.
- **Trees/graphs:** DFS/BFS, max depth, level order, validate BST, DOM tree traversal (very frontend-flavoured: "get all elements with class X", "serialize the DOM"), number of islands.
- **Binary search**, **sorting** (merge/quick, complexity).
- **Big-O:** time and space for each answer. State it out loud.
- **Dynamic programming (lighter):** climbing stairs, coin change, longest common subsequence.

Practice plan: ~50 problems (LeetCode "Top Interview 150" Easy/Medium, strong on arrays, strings, hashmaps, stack, trees). You already solved 700+, so focus on explaining your approach out loud.

Sample (sliding window): longest substring without repeating chars
```js
function lengthOfLongestSubstring(s) {
  const seen = new Map(); let l = 0, best = 0;
  for (let r = 0; r < s.length; r++) {
    if (seen.has(s[r]) && seen.get(s[r]) >= l) l = seen.get(s[r]) + 1;
    seen.set(s[r], r); best = Math.max(best, r - l + 1);
  }
  return best;
}
```

### Machine-coding / UI rounds (build in 45-60 min)
Practise each from scratch in React:
1. **Todo list** (add/edit/delete/filter/persist)
2. **Counter / stopwatch / countdown timer**
3. **Accordion / FAQ** (single vs multi open)
4. **Tabs**, **Modal**, **Dropdown / autocomplete / typeahead** (debounce + keyboard nav + cache)
5. **Star rating**, **Toast notifications**, **Progress bar**
6. **Infinite scroll / pagination / virtualised list**
7. **Image carousel / slider**
8. **Tic-tac-toe, memory game, 2048** (state modelling)
9. **Nested comments / file explorer (recursion)**
10. **Form with validation** (controlled inputs, error messages, submit state)
11. **Data table** with sort, filter, pagination
12. **Heatmap/calendar grid** (like your contribution heatmap: build a 7×N grid from dates)
13. **Theme toggle** and **copy to clipboard**
14. **Kanban board with drag-and-drop**

What interviewers grade: component breakdown, state design, edge cases, accessibility, naming, clean code, then performance. Clarify requirements first; build a working basic version; then improve.

Sample: Accordion (single open)
```tsx
function Accordion({ items }: { items: { id: string; title: string; body: string }[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return items.map((it) => (
    <div key={it.id}>
      <button aria-expanded={open === it.id} onClick={() => setOpen(open === it.id ? null : it.id)}>{it.title}</button>
      {open === it.id && <p>{it.body}</p>}
    </div>
  ));
}
```

Sample: Star rating
```tsx
function Stars({ max = 5 }) {
  const [v, setV] = useState(0); const [hover, setHover] = useState(0);
  return [...Array(max)].map((_, i) => (
    <button key={i} onMouseEnter={() => setHover(i + 1)} onMouseLeave={() => setHover(0)} onClick={() => setV(i + 1)}>
      {(hover || v) > i ? "★" : "☆"}
    </button>
  ));
}
```

---

## Module 13: Frontend system design and behavioural

### Frontend system design (common prompts)
News feed / infinite scroll, autocomplete/typeahead, image gallery, chat app, e-commerce product page, dashboard, collaborative editor, video player, design system / component library, URL shortener UI.

Use the **RADIO framework**:
- **R**equirements (functional, non-functional, devices, scale)
- **A**rchitecture (components, rendering strategy: CSR/SSR/SSG, routing)
- **D**ata model and state (server state vs UI state, normalised store, caching)
- **I**nterface (API shapes, pagination, error/loading states)
- **O**ptimisations (performance, a11y, i18n, security, offline, analytics)

Concepts to know: state management (local, context, Zustand/Redux, TanStack Query), pagination (offset vs cursor), optimistic updates, websockets vs polling vs SSE, caching layers, CDN, error boundaries/retries, feature flags, monorepos, micro-frontends, testing pyramid (unit/integration/e2e: Jest/Vitest, React Testing Library, Playwright), observability (error tracking, RUM).

### Behavioural / project walk-through (STAR: Situation, Task, Action, Result)
Prepare 60-second and 3-minute versions of:
- **"Tell me about this portfolio"**: goals, stack choices (Next.js for SSG/SEO, Tailwind for speed, MDX for content), key challenges (hydration/theme flash, Cache Components + dynamic data, OG images, mobile overflow, deployment mix-up) and results.
- **A bug you fixed** (LeetCode zeros caching bug; horizontal scroll).
- **A trade-off you made** (static vs dynamic data, OG fonts, analytics choice).
- **Work experience stories** from `experience.ts`: the 60% test-time reduction, MCP server, Razorpay integration, AWS deployment: be ready for "how did you measure it?" and "what would you do differently?"
- **Disagreement, failure, learning something fast, leading/mentoring.**

### Common "why" questions about your stack
- Why Next.js over plain React/Vite? SEO, routing, SSG, image/font optimisation, deployment.
- Why Tailwind? Speed, tokens, no naming, purged CSS.
- Why MDX not a CMS? Simple, Git-versioned, no backend; tradeoff: non-technical editing is harder.
- Why Vercel? Zero-config Next hosting, preview deploys, analytics.

---

## Suggested 4-week plan
| Week | Focus |
|---|---|
| 1 | Module 11 (JS core) + output questions; Module 3 (React) hooks; write polyfills daily |
| 2 | Module 4 (CSS/layout) + machine-coding builds (3-4 components); DSA 2 problems/day |
| 3 | Modules 1, 2, 6, 7 (Next.js, rendering, performance, SEO); Module 8 (TS) |
| 4 | Mock interviews, Module 13 (design, behavioural), Module 9, 10; re-do weak topics |

Daily: 1 JS/DOM question, 1 DSA problem, 1 UI build, and 1 "explain my project" answer out loud.

