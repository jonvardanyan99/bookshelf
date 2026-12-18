@AGENTS.md
@docs/conventions.md

# Bookshelf

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind v4 website for browsing books, built on the [Open Library](https://openlibrary.org) open API.

openlibrary.org is the model for pages, sections and content, but Bookshelf is its own website, not a clone:

- It uses our tokens (below), our logo (`icon.svg` + the "Bookshelf" wordmark) and icon. "Open Library" brand copy becomes "Bookshelf", and Internet Archive–specific parts (IA logo, Donate, language lists) are dropped.
- Take what's on the page and roughly how it's laid out from Open Library, never its CSS (their `flex: 2`/`flex: 1`, `min-width`s, `min-height` fallbacks): write the simplest classes that produce it.
- A new page or section is built design first: its layout and content, then its functionality (search, menus, navigation, data) wired up in a later step.

## Commands

```bash
npm run dev                  # Next dev server (Turbopack)
npm run build / start        # Production build / serve it
npm run lint / lint:fix      # ESLint
npm run format / format:fix  # Prettier on src/
npm run type-check           # next typegen && tsc --noEmit
npm run db:push              # Apply src/db/schema.ts to the database (drizzle-kit push)
```

`eslint.config.mjs` mirrors the user's URUQ AI config (`C:\Users\johnv\Desktop\uruq-ai\eslint.config.js` and its `package.json`), adapted only where Next.js requires it; Bookshelf may go beyond it (`eslint-plugin-perfectionist`). Read that config before changing lint or format tooling, never rebuild it from the summary in `docs/conventions.md`. Never edit anything in the URUQ AI project, not even to keep the two in sync.

**Before adding MUI, Formik/Yup or Redux Toolkit/RTK Query**, read [docs/library-conventions.md](docs/library-conventions.md) and follow its section for that library.

`next.config.ts` enables `cacheComponents` and `partialPrefetching`.

**Stale dev cache:** when a change appears in `npm run build` output but not in `npm run dev`, even after restarting it (seen with a `globals.css` rule missing from the dev CSS), Turbopack's persistent dev cache in `.next/dev/cache` is serving an old compile. Stop the dev server, delete `.next/dev/cache` (only the cache, not the whole `.next/dev` folder) and start it again.

**Heavy testing** (the rules are in `docs/conventions.md`), how to do it here:

- **Before building:** check that no other `next build` or `next start` runs and that ports 3100 and 3200 are free (another Claude session may be testing in this repo; the dev server's Turbopack worker under `.next/dev/build` isn't a build).
- **Server:** serve the build on port 3100 with `DATABASE_URL` pointing at a temp file outside the repo, a throwaway `SESSION_SECRET` and `OPEN_LIBRARY_URL` pointing at a local stub. Create the temp database from `drizzle-kit export` applied through `@libsql/client`, so nothing can push to `local.db`. Stop a background `next start` by its process too: stopping its shell can leave the server running on its port.
- **Git Bash:** a script argument that starts with `/` is turned into a Windows path (`/books/…` → `C:/Program Files/Git/books/…`), so set `MSYS_NO_PATHCONV=1` or build the path inside the script.
- **Browser:** headless Chrome (`--headless=new --remote-debugging-port=… --user-data-dir=<a scratch dir>`, a new dir per run) over CDP (**Browser behavior** in `docs/conventions.md`): `Emulation.setDeviceMetricsOverride` for phone widths (`mobile: true`, 320 and 390), `scrollWidth - clientWidth` for horizontal overflow, `Page.captureScreenshot` clips in page coordinates (add `scrollY`). Claude in Chrome's `resize_window` reports success but leaves the viewport at desktop width. In full-page captures, lazy images below the fold come out blank, a capture artifact rather than a bug.
- **Forms:** without JavaScript a failed form returns a fragment with no form or error text (apparently from partial prerendering, and `useActionState`'s `permalink` doesn't help), so test form errors and refills in the browser request format (`Next-Action` header, `encodeReply`).

## Git

Commit rules are in `docs/conventions.md` (**Git**). Commits go on `main`, and the `guard-commands` hook (below) enforces that Claude only suggests them.

## Claude Code hooks

`.claude/settings.json` runs the scripts in `.claude/hooks/` (Node, linted like the rest of the repo). They enforce the rules below and in `docs/conventions.md` that lint can't check, so a new rule of that kind may belong here too. Change them only with their rule.

- `guard-commands`: denies `git commit`, creating a branch, bypassing Husky and shell commands that mention `.env.local`; asks before `db:push`, deleting `local.db` and git commands that discard uncommitted work.
- `guard-files`: denies reading or writing `.env.local`, and writing generated files, the URUQ AI project or secrets in `.env`.
- `guard-code-rules`: denies new text in `src/` that breaks a styling or component rule (`dark:`, arbitrary shadows, bare `button`/`p`/`span`, `next/link`, hardcoded `href`s, hex colors, a `fetch(` outside a service's shared request helper and similar).
- `after-edit`: runs Prettier on the edited file, records it for `verify-on-stop`, and reminds Claude to run `db:push` when `src/db/schema.ts` changes.
- `verify-on-stop`: when a turn edited code, runs `tsc` and ESLint on the edited files and sends failures back to Claude once per round of edits. When it lets the turn end, it shows a Windows notification (`notify.mjs`) with the first line of Claude's last message.

The guards catch mistakes and aren't a security boundary: edits made through shell commands skip all but `guard-commands`.

## Open Library API

- Website: https://openlibrary.org
- API docs: https://openlibrary.org/developers/api
- Covers API: https://openlibrary.org/dev/docs/api/covers

Book covers (`/b/id/`) and author photos (`/a/olid/`) come from `covers.openlibrary.org`, both allowed in `images.remotePatterns`.

Vocabulary (`docs/conventions.md`, **One vocabulary per layer**): `src/services/openLibraryApi/` uses Open Library's words, and everything else uses Bookshelf's: **book** for its work (and a search `doc`), **genre** for its subject where users browse by it (the home page's stacks, the genre pages, the footer, About) and **topic** for a book's own subjects (the book page's Topics), **reading log** for its bookshelves. `Genre.coversSubject` holds the Open Library subject whose books a genre tile shows as covers.

## Architecture

Grouped by feature, then by the shared folders. A fact about one component sits under that component's name.

### Layout (`src/app/layout.tsx`, `src/app/components/`)

`layout.tsx` renders QueryProvider, Header, Footer, Toaster and ActionToast. The skip link is a plain `<a>` before the Header.

- **QueryProvider** wraps the body's content in TanStack Query's `QueryClientProvider`. There is one `QueryClient` per browser and a new one per server render, as TanStack's Next.js guide shows, since a client created in `useState` would be lost if the first render suspends. It never retries and doesn't refetch on window focus.
- **Toaster** configures sonner's `Toaster`: unstyled toasts with our tokens, a type icon from `src/assets/icons/`, a Dismiss button, 5 seconds.
- **ActionToast** reads the toast cookie an action set before redirecting and renders ServerToast, which shows the toast and deletes that cookie.
- `src/app/error.tsx`: fallback for a page that can't render, inside the shared layout. Failed Server Actions show a toast instead.
- `src/app/not-found.tsx`: the 404 page for unmatched URLs and `notFound()` calls, inside the shared layout.

### Header (`src/app/components/Header/`)

- **From `lg`**, one wrapper that carries the only `hidden lg:flex` shows the nav (MainNav, `orientation="horizontal"`), HeaderSearch (the `<search>` landmark: SearchButton, which opens SearchModal) and Account.
- **Below `lg`**, only the logo and HeaderMenu show: between `md` and `lg` the row has no room for a long screen name beside the nav, Search and Log Out.
- **MainNav**'s My Books and Browse are NavLinkButtons that do nothing yet.
- The icons in MainNav and SearchButton are `max-w-none` (**Images** in `docs/conventions.md`), so a long screen name beside them can't squeeze the buttons.
- Every header button with a label is `px-[12px]!` instead of the default 16px, which leaves room for the widest screen name (20 W's) on one line from `lg`, even beside a scrollbar.
- **SearchButton** is a plain client button (`onClick`).

**HeaderMenu** (the menu below `lg`, a client component):

- It holds the open state, carries the only `lg:hidden`, with the menu button on the right, and closes when the window widens to `lg` (`DESKTOP_QUERY`).
- Its Modal (`right`) shows SearchButton, MainNav (`vertical`) and, centered at the panel's bottom below a `gray-light` top border, the account. MainNav fills the space above it (`flex-1`). Account's row is `max-lg:justify-center`, so only the menu centers it.
- Account is an async Server Component, which a client component can't import, so the Header passes it (inside its `<Suspense>`) as HeaderMenu's `account` prop, rendering it a second time for the menu.
- Its SearchButton closes the menu and opens HeaderMenu's own SearchModal, rendered outside the menu's Modal so the two are never nested. HeaderSearch and HeaderMenu each hold their `searchModalVisible`, and only one is ever open.

**Account** shows Log In / Sign Up links, or the screen name, a link to the account page, with LogOutButton:

- A screen name is never cut. It can be 20 characters with no spaces, so it breaks anywhere (`wrap-anywhere`) in the menu. From `lg` it fits the header row on one line, so the header keeps the height `scroll-pt-header-offset` assumes.
- **LogOutButton** is a client Log Out button that opens a confirm Modal (`center`, `alertdialog`) holding the log out form (in FormActionBoundary, its `action` is `logOut`) with Cancel and Log Out. It needs JavaScript, as the streamed Account itself does. Inside HeaderMenu the confirm stacks above the open menu, and Cancel returns to it.

**SearchModal** (modeled on Open Library's search modal, for books and authors, no filters):

- It is the shared Modal at `position="top"` with a fixed `h-[560px]`, so the panel doesn't jump while results load and the results list scrolls inside it.
- SearchModal is always mounted and holds the input's value and the chosen kind (`activeSearchType`, one of `SEARCH_TYPES`, books at first), so both survive closing the modal and navigating. Its **LiveSearch** child is mounted only while open.
- LiveSearch renders `next/form`'s `Form` (a GET to `ROUTES.search` with a hidden `type` input for the chosen kind; `onSubmit` closes the modal) around SearchInput, named `SEARCH_QUERY_PARAM` and focused on open with the kept query selected (through its `ref`), so typing replaces it. Below it, a Books / Authors switch of outlined buttons with `aria-pressed` looks like the search page's tabs, and switching searches the typed query at once.
- LiveSearch calls `useLiveSearch` (`src/hooks/`) once, with the chosen kind's service, slug and outage message, and tells the books and authors responses apart by their `books` or `authors` field (`in`), rendering BookCard or AuthorCard rows.
- **When it searches:** `useDebounce` gives it the query 300ms after typing stops, and only a query with `MIN_SEARCH_QUERY_LENGTH` characters is searched (the input's `minLength` too, so Enter can't submit a shorter one). Reopening searches the kept query again at once (`useDebounce` starts with its value; `fetchOpenLibraryApi` has it cached).
- **The request:** TanStack Query's `useQuery` calls `searchBooks` or `searchAuthors` (our `/api/books` and `/api/authors` routes) with its `signal`, which aborts a request whose query or kind has been replaced. It is keyed by the kind's `slug` and the query (`['books', query]`), the input's current query, but enabled only once the debounced query matches it, so while typing settles a query with a fresh cached result shows it at once instead of the loader.
- **Freshness:** a successful result stays fresh for 5 minutes, so retyping a query shows it from the cache. A failed one (`data: null`) is stale at once, so retyping retries it.
- **What it shows:** Loader while the input's query has no result yet, then EmptyData or the list of cards and, when there are more, a "See all N books" (or authors) link to that kind's search page. An `sr-only` `role="status"` announces "N books found".
- **Failures:** a failed request shows its kind's outage toast (`booksUnavailable` or `authorsUnavailable`, passed to `useLiveSearch`, its message as the `id`) from the `queryFn`, so it shows once per request, never for a cached result. An aborted one rejects instead (see `fetchBookshelfApi`).

`src/app/api/books/route.ts` (`GET /api/books?q=`) serves SearchModal's live results:

- A `q` shorter than `MIN_SEARCH_QUERY_LENGTH` returns 400 without calling Open Library.
- Otherwise it returns `SearchBooksResponse` (`bookCount` and the first 10 `books`, from `searchWorksByText`, cached by `fetchOpenLibraryApi`), with zero books when Open Library rejects the query with a 422.
- It returns 502 when Open Library didn't answer.

`src/app/api/authors/route.ts` (`GET /api/authors?q=`) does the same for authors: `SearchAuthorsResponse` (`authorCount` and the first 10 `authors`, from Open Library's `searchAuthors`), and 502 for any failure, since the author search rejects no query.

### Home page (`src/app/page.tsx`)

It renders WelcomeCards, BrowseStacks, Community and About (in `src/app/components/`).

**BrowseStacks** (Browse the stacks):

- The tiles are `STACK_GENRES`: Featured first, then the 11 genres.
- The open genre lives in the URL (`/?stack=<slug>`, `FEATURED_GENRE` when missing or unknown), and the genre tiles are links. They switch the shelf in place and don't open the genre page.
- `page.tsx` passes its `searchParams` promise unawaited to BrowseStacks, whose heading stays in the static shell. GenreBrowser, inside `<Suspense>`, is the only component that awaits it, and passes plain props: the open genre's slug to GenreTiles (`activeSlug`) and the open genre to GenreShelf.
- GenreShelf (a trending row and one row per subgenre, each a Search API query defined in `GENRES`) streams in inside its own `<Suspense>`.
- Beside its heading, GenreShelf shows a "See all <genre> books" link to the genre page, except on Featured, which has no genre page.

### Account pages (`src/app/account/`)

Log In (`login`) and Sign Up (`create`), modeled on Open Library's `/account/login` and `/account/create`. The server side is under **Accounts and sessions**.

The account page (`/account`, `ROUTES.account`) keeps its heading in the static shell. The proxy sends a logged-out visitor to Log In, and AccountDetails, inside `<Suspense>`, shows the screen name, the email and a Delete Account section. It needs the user for them, so it keeps its own redirect for a session that ends after the proxy's check. DeleteAccountForm asks for the password, which is the confirmation, so there is no confirm modal. A form submitted after the session ended (the account deleted in another tab) says so inline.

### Search page (`src/app/search/`)

`/search?q=…&type=…&page=…` (`ROUTES.search`), Open Library's book and author searches merged into one.

- **Links to it:** the footer's Books, the header's SearchModal submit and its "See all" link, and with `type=authors` the footer's Authors, About's "authors" and the Find Authors welcome card.
- **`type`** (`SEARCH_TYPE_PARAM`) picks one of `SEARCH_TYPES` (`BOOK_SEARCH_TYPE`, the default for a missing or unknown `type`, and `AUTHOR_SEARCH_TYPE`), each with its tab name, placeholder and hint.
- `page.tsx` keeps its "Search" heading in the static shell and passes its `searchParams` promise to Search inside `<Suspense>`.

**Search** trims `q`, reads `page` with `getPageNumber` and renders:

1. The `<search>` form: a `next/form` GET to `ROUTES.search` with SearchInput, a hidden `type` input that keeps the open kind and a Search button. The input needs `MIN_SEARCH_QUERY_LENGTH` characters, is pre-filled with the query and is keyed by it, so a search from the header's SearchModal while the page is open shows its new query instead of the text last typed in the input.
2. The Books / Authors tabs: a `nav` of outlined links with `aria-current` on the open kind, each keeping `q` and going back to page 1.
3. The type's hint, or its results in their own `<Suspense>`.

**Results**, for both kinds: the count, the rows (20 per page, in two columns from `md`, so a page of 20 doesn't leave the right half empty; AuthorBooks and GenreBooks do the same, SearchModal keeps one) and Pagination (keeping `q` and its own `type`). No matches and a page past the end both show EmptyData.

- **BookResults** calls `searchWorksByText` (Open Library's relevance order) and shows one BookCard per book. A query Open Library rejects (422, such as "the" alone) shows EmptyData.
- **AuthorResults** calls `searchAuthors` (most books first, since Open Library's relevance order puts lesser-known namesakes first) and shows one AuthorCard per author: AuthorPhoto at `small`, name, life dates, book count and top book, linking to the author page.

### Book page (`src/app/books/[bookId]/`)

Modeled on Open Library's work page; every ShelfBookCard and BookCard links to it. `page.tsx` passes its `params` promise to BookDetails inside `<Suspense>`.

**`getBookOrExit`** (`src/lib/books.ts`) gets the book for both `generateMetadata` (the book's title) and BookDetails, so the tab title and the page always agree:

- It calls `notFound()` for an id that isn't `OL…W` (checked before any fetch, so an invalid id is never sent to Open Library), one Open Library doesn't know and a deleted book.
- It redirects a merged book (`/type/redirect`) to its `location` (a 404 when that isn't another book's id).
- It returns the book, or `null` when Open Library didn't answer.
- `notFound()` has to run in `generateMetadata` too: one thrown only by the streamed BookDetails leaves the site's default title on the 404.
- The page streams, so a 404 there is sent with status 200 and `noindex`, as Next does for `notFound()` after streaming starts.

**BookDetails** renders the cover, title, first publish year, authors, stats, description and topics (one pill each, without duplicates). The description (6 lines) and the topics (3 rows) collapse inside ExpandablePreview, and ReactMarkdown renders the description. These children fetch their own data in their own `<Suspense>`:

- **BookDetailsCover** holds the whole cover choice: the work's own cover (`covers`) or, since many works have none while an edition does, the `cover_i` the Search API reports for the book (`searchWorkById`), the same cover its ShelfBookCard shows. When that search fails it shows BookCover's placeholder beside the `bookDetailsUnavailable` toast (a fragment, the one exception to returning only the toast), so the layout doesn't move.
- **FirstPublishYear** shows the Search API's `first_publish_year`, from the same cached `searchWorkById` call, since the work's own `first_publish_date` is free text that is often missing or an edition's date, such as 2001 for The Lord of the Rings. It shows nothing when the search has no year.
- **AuthorNames** links each author to the author page, once each and skipping a 404, merged or deleted author. When any author fails to load (not a 404), it shows only the toast, so a partial author list never passes for the full one.
- **BookStats** shows the ratings, with RatingStars showing the average as five stars rounded to the nearest half, and the reading-log counts.

### Author page (`src/app/authors/[authorId]/`)

Modeled on Open Library's author page; AuthorNames on the book page, AuthorCard and Markdown links to Open Library authors lead to it. It mirrors the book page:

- `generateMetadata` (the author's name) and AuthorDetails share `getAuthorOrExit` (`src/lib/authors.ts`): `notFound()` for an id that isn't `OL…A`, an unknown and a deleted author, a redirect for a merged one.
- **AuthorDetails** shows AuthorPhoto at `large`, the name, life dates (`getLifeDates`), the Bio in ExpandablePreview and ReactMarkdown, then a Books section.
- **AuthorBooks**, in its own `<Suspense>`, takes the `currentPage` AuthorDetails reads from `searchParams` with `getPageNumber`, as Search passes its own. It lists the author's books with `searchWorksByAuthor` (20 per page, Open Library's relevance order, which puts the best known first) as BookCard rows with Pagination, whose links jump to the Books heading (its `id` is AuthorBooks' `titleId`).
- The book count comes from the Search API, so it can differ from the author search's `work_count`.

### Genre pages (`src/app/genres/`)

A genre index and one page per genre in `GENRES`, modeled on Open Library's `/subjects` index and subject pages. Featured isn't a genre, so it has neither. Its query is a popularity query, not a subject, and its rows each use their own sort, which a genre page's single sort would lose.

- **Links to them:** the home shelf's "See all" link, About's "genres" and the footer's Genres link go to the index. The index's own cards link to each genre page, and each genre page has an "All genres" link beside its heading, back to the index (the same look as the home shelf's "See all").
- **The index** (`/genres`, `ROUTES.genres`) is static, built from `GENRES` with no fetch. Its GenreCard grid has 1 column, 2 from `sm` and 3 from `lg`. Each card holds the genre's name, linking to its page, and its subgenres as links to that page with `?subgenre=`.
- **A genre page** (`/genres/[genreSlug]?subgenre=…&page=…`, `ROUTES.genre(genreSlug)`): `generateMetadata` (the genre's name) and GenreDetails share `getGenreOrExit` (`src/lib/genres.ts`), which calls `notFound()` for a slug not in `GENRES`. Slugs are case-sensitive, as `?stack=` is.
- **GenreDetails** awaits `params` and `searchParams`. It renders the name and a nav of subgenre tabs: outlined links with `aria-current`, with "All" (the genre's own query, a link with no params) first. The tabs wrap on narrow screens. An unknown or missing `subgenre` shows All.
- **GenreBooks**, in its own `<Suspense>`, mirrors AuthorBooks. It lists the chosen tab's books with `searchWorksBySubject` (20 per page) as BookCard rows in two columns from `md`, with the count, and Pagination that keeps `subgenre` (no `targetId`, as on the search page). A page past the end shows EmptyData.

### Accounts and sessions

Open Library's API has no account endpoints, so accounts live in our own database, managed by Better Auth.

- `src/actions/auth.ts`: the `signUp`, `logIn`, `logOut` and `deleteAccount` Server Actions. `deleteAccount` checks the password with Better Auth's `verifyPassword`, deletes the user with `deleteUser` (`dal.ts`) and calls `signOut` to clear the cookies.
- `src/proxy.ts`: on a GET, redirects a logged-in user from the Log In and Sign Up pages to home and a logged-out one from the account page to Log In. When the session lookup fails, it leaves the request to the page. It passes on Better Auth's `Set-Cookie` that clears a session cookie whose session no longer exists (logged out elsewhere, expired or its user deleted).
- `src/lib/` is server-only code. Besides the files below and the three `get…OrExit` lookups above:
  - `dal.ts`: `getCurrentUser`, through `auth.api.getSession`, and `deleteUser`, which deletes the user's sessions, accounts and user row in one `db.batch`, so everything goes or nothing does. Better Auth's own `deleteUser` runs separate deletes, and one failing halfway left a user who could never log in. Don't turn on its Drizzle adapter's `transaction` option for that: with the local SQLite file, parallel sign ups then failed on locks. A new table that holds a user's data joins the batch.
  - `toast.ts`: `setRedirectToast`, the toast cookie an action sets before redirecting.

**Better Auth** (`src/lib/auth.ts`): email and password accounts, with sessions stored in the database for 7 days.

- The session is in its httpOnly `better-auth.session_token` cookie, `Secure` and `__Secure-` prefixed when the base URL is https. `SESSION_SECRET` is its `secret`.
- Its `baseURL` is `https://` plus Vercel's `VERCEL_PROJECT_PRODUCTION_URL` on Vercel and `http://localhost:3000` elsewhere.
- The actions call `auth.api.*` directly, and the `nextCookies` plugin, which must stay last, sets their cookies.
- There is no `/api/auth` route handler, so none of its HTTP endpoints are public: add one only when a feature needs it (OAuth callbacks), and then also its rate limit.
- Its `name` is our `screenName` column, and the `username` plugin's lowercased `username` is `screenNameKey`. The plugin's own validator is off, since `SIGN_UP_SCHEMA` validates screen names.
- `advanced.database.generateId: 'serial'` keeps integer ids.

**Rate limit** (`src/lib/rateLimit.ts`): Better Auth's only covers its HTTP endpoints, not `auth.api` calls, so the actions use this one.

- 10 log in attempts per email and 30 per IP per 15 minutes, 10 sign up attempts per IP per hour, 10 delete account attempts per user per 15 minutes. A successful log in resets only the email's count.
- It is in-memory, so it holds only with a single server process: on Vercel each function instance keeps its own counts.
- The IP is the last `x-forwarded-for` entry, which only a proxy in front of the app makes trustworthy, as Vercel does: without one a client can set it, and only the per-email limit still holds.

**Database** (`src/db/`): Drizzle ORM on SQLite via `@libsql/client`, in `local.db` (gitignored). It holds Better Auth's tables, named in the plural (`usePlural`): `users`, where `screenNameKey` (the lowercased screen name) makes screen names unique regardless of case, `sessions`, `accounts` (each password hash is in a `credential` account row) and `verifications`.

**Environment:** `.env` (committed) holds `OPEN_LIBRARY_URL=https://openlibrary.org`; `.env.local` (gitignored) holds `DATABASE_URL=file:local.db` and `SESSION_SECRET` (`openssl rand -base64 32`). Production's values are set in Vercel (see **Hosting**).

### Services (`src/services/`)

**`openLibraryApi/index.ts`** (`fetchOpenLibraryApi`) calls native `fetch` with the base URL from `OPEN_LIBRARY_URL`, the `User-Agent` header and a 10-second timeout, and always returns `{ data, status }`:

- Success: `{ data, status: 200 }`, cached for days.
- An error status (404, 503…): `{ data: null, status }`, cached for minutes.
- Open Library didn't answer (timeout, network, a body that isn't JSON): `{ data: null, status: null }`, cached for minutes.

Failures are cached that briefly so a later record or a recovery shows up on its own, and cached at all so an outage never fails the build. `FAILED_RESULT_CACHE_LIFE` is the `minutes` profile (refreshed after 1 minute) with the browser's `stale` cut from 5 minutes to 30 seconds, the lowest Next allows (**Services** in `docs/conventions.md`).

Response types describe only the success body. Open Library answers an unknown work or author with a 404, and everything else it can't find (unrated works, whose `average` is `null`, empty shelves, unknown subjects, searches with no match) with a 200 and zeros or empty lists.

Its endpoints, grouped by domain:

- `subjects/`: `fetchSubject`.
- `works/`: `fetchWork`, `fetchWorkRatings`, `fetchWorkBookshelves`, by `workId`.
- `authors/`: `fetchAuthor`, by `authorId`, with the same three record kinds as `fetchWork`: an author, a merged author's redirect and a deleted author.
- `covers/`: the Covers API serves both kinds of image: `getBookCoverUrl` for a book's cover (BookCover) and `getAuthorPhotoUrl` for an author's photo (AuthorPhoto).
- `search/`, the Search API:
  - `searchWorks`: the home page's book rows, English works with full text, 20 per row, `trending` by default.
  - `searchWorksByText`: the book search page's results and the header's live results, by `query`, `page` and `limit`, with `numFound` and each book's `first_publish_year`, without those filters or a sort.
  - `searchWorksByAuthor`: the author page's books, by `authorId`, `page` and `limit`, with the same fields as `searchWorksByText`.
  - `searchWorksBySubject`: a genre page's books, by a genre's or subgenre's `query`, `page` and `limit`. It uses the same fields as `searchWorksByText`, English works only and the `trending` sort, since Open Library's relevance order puts reference books about the genre first. It has no full-text filter: Bookshelf has no reader. So `SearchWorksByTextResponse`, `SearchWorksByAuthorResponse` and `SearchWorksBySubjectResponse` are all `WorkSearchResults`, whose books BookCard renders.
  - `searchWorkById`: one work's `cover_i` and `first_publish_year`, by `workId`, without those filters.
  - `searchAuthors`: the author search, by `query`, `page` and `limit`, sorted by `work_count`, without authors of no books (duplicate and empty records; `work_count:[1 TO *]`). The query is in brackets so its `OR` can't bypass the filter, and its search syntax characters are escaped, since Open Library searches a query with a stray one as plain text only while nothing is added to it.

**`bookshelfApi/index.ts`** (`fetchBookshelfApi`) is the browser's helper for our own routes: native `fetch` on the current origin with the caller's `AbortSignal` plus a 10-second timeout, no caching, and the same `{ data, status }` result. The exception: it rethrows when the caller's signal aborted, so TanStack Query drops the cancelled request and `useLiveSearch`'s `!data` means only an outage. `bookshelfApi/books/` holds `searchBooks`, by `query`, and `SearchBooksResponse`, shared with the route, and `bookshelfApi/authors/` the same for authors (`searchAuthors`, `SearchAuthorsResponse`).

**What a failure shows:** a 404 book or author is handled where it's fetched (`getBookOrExit`, `getAuthorOrExit`, AuthorNames). Everywhere else `!data` is the outage, shown through ServerToast with one of these `TOAST_ERROR_MESSAGES`. ServerToast uses the message as the toast `id`, so several components show one toast:

- `booksUnavailable`: GenreCovers, BookList, BookResults, AuthorBooks and GenreBooks, which fetch their own data and render only the toast when it fails, and LiveSearch for the `/api/books` route's 502.
- `authorsUnavailable`: AuthorResults the same way, and LiveSearch for the `/api/authors` route's 502.
- `bookUnavailable` and `authorUnavailable`: BookDetails and AuthorDetails the same way, which show one book or author, so their message is singular.
- `bookDetailsUnavailable`: AuthorNames, BookStats, BookDetailsCover and FirstPublishYear, whose page still shows the book.

### Shared components (`src/components/`)

Typography, Button, Link, TextField and Loader are the basic ones (the variants are under **Design**).

**Modal** is React Aria Components' `ModalOverlay` (the dimmed full-screen layer), `Modal` and `Dialog`: a panel with a Close button above its `children`.

- **Props:** they extend `ModalOverlayProps`, and the rest is spread onto `ModalOverlay`. `isOpen`, `onClose`, `position` and `aria-label` (it names the dialog) are required; `role` (LogOutButton's `alertdialog`) and `className` are optional. `className` merges with the panel's own classes for a caller's own additions; no caller passes it yet.
- **`position`** (`ModalPosition`, declared in Modal and imported by ModalPanel, whose `CLASS_NAMES` hold each position's size) places and sizes the panel:
  - `right` (HeaderMenu): an `h-full w-[280px]` panel on the right edge with a left border.
  - `top` (SearchModal): an `h-[560px] w-[640px]` panel floated 48px down with a rounded border, at least 12px from the sides (as the header insets its content) and from the bottom, shrinking its height on short screens.
  - `center` (LogOutButton): a `w-[400px]` rounded panel, centered, at least 12px from every edge.
- **Closing:** `onClose` replaces the library's `onOpenChange`. Modal calls it when React Aria reports a close (Escape, a backdrop click) and from its Close button and link clicks, so HeaderMenu's `menuModalVisible` only changes through `showMenuModal` and `hideMenuModal`.
- **Content:** a full-height flex column, so a child can fill and scroll inside it.
- **Animation:** CSS transitions on React Aria's `data-entering` and `data-exiting` states, which React Aria waits for before unmounting. The overlay fades, and the panel slides in from the right edge (`right`) or scales up from 95% (`top`, `center`), its movement only under `motion-safe:`, so reduced motion keeps just the fade. Don't go back to React Aria's Sheet: it slides a full viewport on every open, so a panel smaller than the viewport appeared only after a visible delay.
- **Scroll lock:** React Aria releases its own (`overflow: hidden`, plus `scrollbar-gutter: stable` on `html` when the page has a scrollbar) as soon as closing starts, and the returning scrollbar would move the top panel half a scrollbar width right while it animates out. So the ModalPanel child, which renders the `Modal` and is mounted until the exit ends, holds its own lock with `usePreventScroll`. React Aria counts the locks, so the page unlocks only when both are released. The hook comes from `react-aria`, a direct dependency for this: keep its version the one `react-aria-components` depends on, so they share one counter.
- **What React Aria handles:** the focus trap and restore, Escape, backdrop clicks, hiding the page from screen readers and the scroll lock. It leaves sonner's toaster usable above the modal because sonner marks it `data-react-aria-top-layer`. Modal adds closing on a link click inside it.

**Images:**

- **PortraitImage** is what BookCover and AuthorPhoto share: the portrait box at a `size` (200×300, 120×180, 44×66), with its image from the caller's `getImageUrl` (the Covers API helper for the box's image size) or, when the caller passes none, its placeholder: a crossed-out image icon with the caller's optional `placeholderCaption` in gray below it. The caller passes its look as `className`.
- Its image is `unoptimized`, loaded straight from the Covers API, which already serves each image at the size requested (`M` for the 44×66 box, `L` for the others, wide enough for a 3:2 landscape image that fills the box's height under `object-cover`). Vercel's image optimizer counted every cover, width and format as a transformation and used most of the free tier's monthly 5,000.
- **BookCover** (ShelfBookCard, BookDetailsCover, GenreCovers and BookCard): PortraitImage with 4px corners, `shadow-cover`, the spine shading and the caller's `className` for the hover lift. It fetches nothing, so client components (BookCard in SearchModal) can render it too. The Search API cover fallback lives in BookDetailsCover, since ShelfBookCard's and GenreCovers' ids already come from the Search and Subjects APIs, where a search would find nothing.
- **AuthorPhoto** (the author page and AuthorCard): PortraitImage with 8px corners, by `authorId`. The Covers API serves an author's photo directly by author id, the same image as by photo id, so no request for the author's record is needed. It answers 404 (`default=false`) for an author without one, so AuthorPhoto is a client component that shows the placeholder when the image fails to load, after an empty box for a moment. It needs no `key`: Next mounts a new page for each author (its router keys a dynamic segment by its value), so one author's missing photo isn't kept for the next. Author ids aren't rate-limited (130 photos in 10 seconds all loaded), unlike the API's other lookups.
- Both show their caption ("No cover", "No photo") only when the caller passes `hasPlaceholderCaption`: ShelfBookCard, BookDetailsCover and the author page do; a `small` box has no room for it.

**BookCard** (the search page, the author and genre pages and SearchModal) is one book result row: cover, title, authors, first publish year, linking to the book page. **AuthorCard** (the search page and SearchModal) is one author result row: photo, name, life dates, book count and top book, linking to the author page.

**Long words:** text from Open Library breaks anywhere (`wrap-anywhere`), since real titles and names hold words too long for a phone row, such as "Lexie en pneumonoultramicroscopicsilicovolcanoconiosis" or "Entwicklungsländer/Afrikastudienstelle". The class is on the text columns of BookCard, AuthorCard and the book and author pages, and on the count lines of BookResults and AuthorResults, which repeat the query.

**ExpandablePreview** (the book page's description and topics, the author page's Bio) is a client component that fades the clipped bottom and shows its Read more / Show all toggle (with a chevron that turns up while expanded) only while the content overflows (measured with a `ResizeObserver`, so it follows the window width). It expands when focus enters the hidden part. Without JavaScript the preview stays collapsed.

**ReactMarkdown** (the book page's description, the author page's Bio) wraps `react-markdown` for text Open Library sends as Markdown or HTML (some imported descriptions are HTML, such as The Mayor of Casterbridge's):

- `remark-breaks` keeps each single line break, since plain-text descriptions rely on them, and `remark-gfm` (`singleTilde: false`, so "~1900" isn't struck through) turns bare URLs into links.
- HTML goes through `rehype-raw` and `rehype-sanitize` (GitHub's schema: no scripts, styles, event handlers or `javascript:` links), which prefixes every `id` with `user-content-` so a description can't take over the page's own ids. `remark-rehype`'s own prefix is off so footnote ids aren't prefixed twice, and `#` links get the same prefix to keep pointing at them.
- Only the elements in `ALLOWED_ELEMENTS` render, and anything else is unwrapped to its text. An image shows its alt text, and headings and code blocks become paragraphs, since the text sits under the caller's own heading.
- A link to an Open Library book or author goes to our book or author page, any other relative link to Open Library, and one whose address can't be parsed (or a bare `#`) shows as plain text instead of failing the page.
- A caller's `components`, `rehypePlugins` and `remarkPlugins` are added to these.

**Pagination** (the search, author and genre pages) is numbered page links for a paged list, shown by its caller only when there is more than one page:

- Always 7 slots, computed by its own `getPageLinks`: every page up to 7 pages; otherwise the first and last page, the current page and its neighbours, and "…" gaps that each hide at least two pages. It wraps when page numbers get long, though 7 slots fit a phone for most counts.
- The current page is an `outlined` link with `aria-current` (the selected look). Icon-only Previous / Next chevron links (`aria-label` "Previous page" / "Next page") show only when there is a page that way.
- The caller passes the `route`, `currentPage`, `pageCount` and `aria-label`. Optional: the `searchParams` to keep beside `page` (the search's query and type, a genre page's chosen subgenre; the author page and a genre's All tab have none), `className` (no caller passes one yet) and `targetId`, the `id` its links jump to (the author page's Books heading, which sits below the photo and bio; without it a new page opens at the top, as on the search page).
- No library: the maintained ones are client components.

**Smaller ones:**

- **SearchInput** (LiveSearch and Search): a magnifying glass icon beside a styled `type="search"` input. Its props are the input's own, spread onto it, except `className`, which places the row. It has no state or effects, so each caller sets the name, label, value, change handler and focus it needs.
- **Loader**: at `large` it has `py-[144px]` (320px tall with its spinner) for page and section fallbacks. BookRow, whose row has a known height, overrides it with `py-[106px]!`. The other sizes have no padding of their own.
- **TextField**: a label, an input and its errors. A `password` field has an eye button inside the input that shows and hides the typed password, and turns off spellcheck and auto-capitalizing, which browsers apply to the visible text. `globals.css` hides Edge's own reveal button (`::-ms-reveal`), so only ours shows.
- **EmptyData**: the gray "Nothing here yet." a fetched list or field shows when it comes back empty, such as a book's Description or Topics.
- **ServerToast**: a client component a Server Component renders to show a toast with the `message` and `type` it passes, and to delete the `cookieToDelete` cookie when given.
- **FormActionBoundary** wraps every form that calls a Server Action: a `catchError` boundary that turns a rejected action, such as a lost connection, into an error toast and remounts the form empty.

### Constants (`src/constants/`)

- `routes.ts`: `ROUTES` (`account`, `authorsApi`, `booksApi`, `genres`, `home`, `logIn`, `search`, `signUp`, and `author(authorId)`, `book(bookId)`, `genre(genreSlug)`).
- `search.ts`:
  - `SEARCH_QUERY_PARAM`, `q`: the search query's URL parameter, shared by the header's LiveSearch, Search, the `/api/books` and `/api/authors` routes and their services.
  - `SEARCH_TYPE_PARAM`, `type`: the kind of results, on the search page and in the header's LiveSearch form.
  - `MIN_SEARCH_QUERY_LENGTH`, 3: the shortest query Open Library's Search API accepts (it answers a shorter one with a 422). The author search accepts any query, but uses the same minimum so both kinds follow one rule.
- `searchTypes.ts`: `SEARCH_TYPES`, the kinds of search on the search page and in SearchModal, `BOOK_SEARCH_TYPE` first as the default and `AUTHOR_SEARCH_TYPE`, each its own constant so a link to one kind reads its `slug` instead of a literal.
- `genres.ts`:
  - `GENRES`: the 11 genres and their subgenres, which the genre pages show.
  - `FEATURED_GENRE`: the home page's default stack, which isn't a genre.
  - `STACK_GENRES`: Featured plus `GENRES`, the Browse the stacks tiles.
  - `SUBGENRE_PARAM`, `subgenre`: a genre page's chosen tab, read by GenreDetails and linked to by GenreCard.
- `cookies.ts`: `TOAST_COOKIE`.
- `toasts.ts`:
  - `TOAST_SUCCESS_MESSAGES`: the success messages for actions that redirect, a list of `{ message, name }` whose names are the `ToastName` the toast cookie holds.
  - `TOAST_ERROR_MESSAGES`: every error toast, keyed by name: `unexpected` (shared by actions and FormActionBoundary), `connectionLost` (FormActionBoundary's offline error) and the five outage messages listed under **Services**.
- `formFields.ts`: `PASSWORD_FIELD`, the password field's name in schemas and inputs.
- `links.ts`:
  - `OPEN_LIBRARY_LINKS`: the openlibrary.org pages the footer, Community and About link out to: `home` for About's credit, and the rest for what Bookshelf leaves to Open Library (developer docs, data dumps, bots, catalog editing and librarians).
  - `BOOKSHELF_ISSUES_URL`: the GitHub repo's Issues page, Bookshelf's only contact channel (the footer's Contact Us and the feedback welcome card).

### Utils (`src/utils/`)

- `formSchemas.ts`: the Zod schemas and `ERROR_MESSAGES`.
- `forms.ts`: `parseForm` reads and validates a form for an action.
- `routes.ts`:
  - `getRouteWithParams`: a route plus its query string, for every link that carries search params (GenreTile, Pagination, Search's tabs, GenreDetails' tabs, GenreCard's subgenre links, LiveSearch's "See all" link and the author search links in the footer, About and the Find Authors welcome card). The route is typed as one of `ROUTES`' plain paths or what one of its functions returns (`/authors/${string}`, which is why they return `as const` template literals), so any other string fails type-check.
  - `getPageNumber` (the search, author and genre pages): a `page` search param as a positive integer, 1 for anything else. It is capped at 100,000,000, since Open Library's search fails on a page whose offset doesn't fit a 32-bit integer (a capped page is past the end, so it shows EmptyData).
- `cookies.ts`: the client-only `deleteCookie`.
- `search.ts`: `isQueryLongEnough`, whether a query has `MIN_SEARCH_QUERY_LENGTH` characters, counted as code points like Open Library does (`useLiveSearch`, Search and the two search routes).
- `bookRecords.ts`: pure helpers for Open Library's book ids and records, beside the fetching `lib/books.ts`: `getBookId` (`/works/OL…W` → `OL…W`), `isBookId`, and `isBook` and `isMergedBook`, type guards for `fetchWork`'s three record kinds (a book, a merged book's redirect and a deleted book), which TypeScript can't narrow by their nested `type.key`.
- `authorRecords.ts`: the same for authors: `getAuthorId` (`/authors/OL…A` → `OL…A`), `isAuthorId`, `isAuthor`, `isMergedAuthor`, and `getLifeDates` ("birth – death", "Born …" or "Died …") for the author page and AuthorCard.

### Hooks (`src/hooks/`) and types (`src/types/`)

- `useFormAction.ts`: `useActionState` on the Server Action itself, so forms work without JavaScript, plus an effect that shows the `toastError` it returns.
- `useDebounce.ts`: a value that updates only once it stops changing for the given delay (`useLiveSearch`'s query).
- `useLiveSearch.ts`: LiveSearch's search of the chosen kind (books or authors): the debounce, the request, its freshness and the outage toast.
- `models.ts`:
  - `ParsedForm`: the result of `parseForm`.
  - `ApiResult`: the result of every service's shared request helper (`fetchOpenLibraryApi`, `fetchBookshelfApi`).
  - `ToastType`: the kinds of toast ServerToast can show.
  - `CoverSize`: the Covers API's image sizes, used by `getBookCoverUrl`, `getAuthorPhotoUrl` and PortraitImage.
  - `ComponentSize`: the shared components' standard size set (`large`, `medium`, `small`): Loader, PortraitImage, BookCover and AuthorPhoto.
  - `SearchType`: the shape of `SEARCH_TYPES`.
  - `Genre` (with `coversSubject`) and its `Subgenre`: the shapes of `GENRES` and `FEATURED_GENRE`.
- `formStates.ts`: form state types, each the shared `FormState` (`errors`, `message`, `toastError`, `values`) with its own schema's field names.
- `env.d.ts`: types `DATABASE_URL`, `OPEN_LIBRARY_URL` and `SESSION_SECRET` as strings; they are always set, so the code reads them without checks.

## Hosting

Vercel deploys every push to `main` of the GitHub repo (GitHub Pages can't host the app: it serves only static files, and the app needs Server Actions, cookies, the proxy and a database). The production database is Turso (hosted libSQL), since a SQLite file doesn't persist on Vercel. Vercel's environment variables hold `DATABASE_URL` (`libsql://<database>.turso.io?authToken=<token>`: `@libsql/client` reads the token from the URL, so the code needs no separate variable) and its own `SESSION_SECRET`; `OPEN_LIBRARY_URL` comes from the committed `.env`. Keep Vercel's function region next to the Turso database. A schema change reaches production by running `npm run db:push` with the Turso `DATABASE_URL` set in the shell, which takes priority over `.env.local`.

## Design

Light theme only: there is no dark mode, so never use `dark:` variants.

- **Colors:** `white` #ffffff (cards, inputs), `black` #1f1b16 (text), `primary` #7a2e2e / `secondary` #5e2222 (buttons, links, hover), `error` #b3261e, `success` #2f6b4f, `beige` #faf7f2 (page), `gray` #6b6259 (secondary text), `gray-light` #e7e0d6 (borders), `gold` #c08a3e (decorations only, too light for text).
- **Font:** Inter.
- **Typography variants:** `h1|h2|h3|h4|body|subtitle|caption` → 48/36/28/22/16/14/12px. A page's `h1` is `text-h2!` (36px) on content pages, whose title sits above a list or details (the book, author, search and genre pages and the genre index), and `text-h2! md:text-h1!` (36px below `md`, 48px from it) on standalone pages; the home page's welcome title is `text-h4!`.
- **Button variants:** `primary` (filled), `outlined` (white with a border), `ghost` (no background until hover, so it goes on a background lighter than `gray-light`), `icon` (the `ghost` look on a centered 36px square, for a button that shows only an icon: the menu and close buttons, and TextField's show password button at 28px). `outlined` shows the same selected look as Link's when the button has `aria-pressed` (SearchModal's Books / Authors switch). Default size `h-[36px] px-[16px] text-body` (except `icon`), on one line (`whitespace-nowrap`).
- **Link variants:** `inline` (underlined primary text, for a link in a paragraph, and for a short link beside a heading or in a row of links: GenreShelf's "See all" and "Jump to" links, the genre page's "All genres", GenreCard's subgenres), `text` (primary text without an underline, for a list of links (the footer) and a card's title link (GenreCard)), `plain` (no look: the logo), `outlined` and `primary` (the same look as Button's). `outlined` shows a selected look (primary border, beige background) when the link has `aria-current` (the open genre tile, Search's open tab, the genre page's open subgenre tab, Pagination's current page).
- **Icons:** Lucide SVG files in `src/assets/icons/` (no icon package), with the stroke set to a token color in the file (`primary` on cards and the header's nav buttons, `gray` on the search button, `gold` on decorative fact icons, `white` on primary buttons, `black` on `icon` buttons (the menu, close and show password buttons) and on outlined buttons' chevrons (the book page's Read more / Show all toggles, Pagination's Previous / Next); `gold` and `gray-light` fills on the rating stars), since `next/image` can't pass `currentColor`. The one exception is the browser's clear button in a `type="search"` input, which only CSS can style: `globals.css` replaces it with `x.svg` as a mask painted `gray`, fading to `black` on hover.
- **Shadows:** `shadow-raised` for cards, tiles, filled buttons and the header; `shadow-lifted` for hovered tiles and filled buttons, and for toasts and modal panels; `shadow-cover` for book covers and `shadow-cover-lifted` for a hovered one. The lifted shadows have a negative spread so the scroll rows' padding doesn't clip them.
- **Book hover:** the cover in ShelfBookCard and BookCard rises 4px with `shadow-cover-lifted` and its title turns `primary`.
- **Fade in:** `animate-fade-in` (200ms, opacity only) on content that streams in: the home page's book rows, the search results, the book page, the author page and its books, and the genre page and its books.
- **Scrollbars:** `scrollbar-thin` (a `@utility` in `globals.css`: a thin `gray` thumb on a transparent track) on every horizontal scroll row (`overflow-x-auto`): the welcome cards, the genre tiles and the book rows, and on SearchModal's results list, which scrolls vertically. Each row's padding is `p-[4px_4px_12px_4px]`: 4px of room for its items' shadows, focus outline (2px, 2px away) and hover lift, and 12px at the bottom so the scrollbar sits clear of the items. The page's own scrollbar stays native.
- **Header offset:** `scroll-pt-header-offset` (77px: the sticky header's 65px plus the 12px gap below it) on `<html>` in `layout.tsx` (**Values that depend on another component** in `docs/conventions.md`), for links to an `#id` (a genre shelf's subgenre rows, the skip link, footnotes) and Next.js's scroll to the top of a new page. Update it whenever the header's height changes.
- **Layout widths:** `max-w-standalone-page` (400px) for standalone pages, whose content is one short block (a form or a message): Log In, Sign Up, the account page, the error and not found pages.
- **Text spacing scale:**
  - `4px`: a title and its own description or value (fact name → line, stat value → label, card title → description), and between links in a compact link list (footer).
  - `8px`: an icon → its label in a button, link or input row (`12px` in the Community facts and toasts, whose icons are 20px or more and sit beside a block of text), a welcome card's icon → its text, and a book row's cover → its title.
  - `12px`: a heading → its content (a scroll row's 4px top padding counts, so its heading takes `mb-[8px]`), and between paragraphs or text list items.
  - `16px`: between cards (welcome cards, genre tiles, books, search results, book stats), and a search result's image → its text.
  - `24px`: text → its button, and between side-by-side columns.
  - `32px`: between page sections, including the titled sections inside a column (the book page's Description and Topics, the author page's Bio).
- **z-index order:** `z-1` raised genre-tile cover (GenreCovers), `z-2` sticky header (Header), `z-3` skip link (`layout.tsx`, above the header), `z-4` modal overlay (Modal's `ModalOverlay`, portaled to body), `z-5` toasts (Toaster).
