# Static homepage startup

Run `npm run build` and `npm start` to test this path. Running `next build`
alone produces the ordinary App Router version, which is also used during
development and client navigation to the homepage.

For direct visits to static locale homepages, build.mjs keeps Next's HTML,
styles, metadata and structured data. It replaces the App Router bootstrap
with an ES module that hydrates interactive sections using Preact compat.
Links on these documents use normal browser navigation. RSC responses and
other routes retain Next's runtime.

When adding an interactive section, wrap the public component in HomeIsland,
register it in client.tsx and update the expected names in build.mjs. Its props
must be JSON serializable and public. Plain links and native controls can use
server HTML alone. The adapters here implement only the Next APIs used by
these components. Check them when changing navigation, images or analytics.

After upgrading Next, check the static document format and prerender manifest.
Verify a direct /en and /ar load in production, including menu and keyboard
navigation, globe worker requests, scrolling in both directions, reduced
motion and the footer. Check that only one runtime starts, and test a navigation
back to the homepage from another App Router page. Run separate mobile and
desktop Lighthouse audits with the same analytics configuration as production.
