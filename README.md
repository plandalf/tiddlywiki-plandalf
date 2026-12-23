# Plandalf for TiddlyWiki

Add a Buy button to open a Checkout, an inline Checkout to take payment on the page or a Deadline timer to show time remaining. Sellers need a Plandalf account. Free for your first $2k in sales.

Setup guide with screenshots: https://plandalf.com/docs/websites/tiddlywiki

Visitors load https://<host>/js/plandalf-sdk.js asynchronously once when an element appears, or throughout the site with Load on every page. The script can fetch Checkout and timer data. No API key or server calls to Plandalf. Remove other SDK tags. For restrictive policies see https://plandalf.com/docs/help/troubleshooting#csp.

## Options

Enter a Checkout link (last path segment) or slug in `link`. Enter a Timer slug in `timer` for a Deadline timer or to apply one to a button. Deadline timers need your shop's own Plandalf host. Use admin.plandalf.dev (default) or a subdomain of plandalf.dev.

- Button text (label) defaults to Buy now. CSS class (class) defaults to plandalf-buy.
- Opens as (frame) modal Centred box, slideout Panel from the side, bottom Sheet from the bottom, fullscreen Full screen.
- Shows as (timer frame) inline In the page, bar Floating bar, banner Strip at the top of the page.
- Checkout size (size) standard, compact, wide, fullscreen.
- Alignment (align) left, center, right.
- Mode (mode) leave out for the site default (initially live), live or test. Add your site's address in Plandalf under Settings > Advanced > Test domains and connect a Stripe test account. Without both the checkout is live even when you choose Test.

## Installation

Back up your wiki. Download [1.0.0](https://github.com/plandalf/tiddlywiki-plandalf/releases/download/v1.0.0/tiddlywiki-plandalf-1.0.0.zip). Drag checkout.json or checkout.tid into a single-file wiki, import, save and reload. For Node.js copy the checkout folder into the wiki's plugins directory and restart. Use only one method. Open the Plandalf plugin's settings tab under Control Panel > Plugins. Only give trusted people wiki write access. Settings are ordinary wiki tiddlers.

Place a widget in a tiddler, on its own line.

```
<$plandalf-checkout link="course" label="Join now" align="center"/>
<$plandalf-embed link="course"/>
<$plandalf-timer timer="spring" frame="inline"/>
```

The SDK stays in the open wiki after the first use. Reload after changing the host or removing the plugin. Remove widget calls before deleting the plugin and saving, or removing the folder and restarting. Static HTML exports contain markup only.

Tested TiddlyWiki 5.4.1 on Node 24.15.0 with CLI rendering and a real wiki in Chrome at 1280 and 390 pixels, including import, settings and opening tiddlers. No test payment was made. Run node test.cjs after installing tiddlywiki@5.4.1 and jsdom@27 under .sandbox. BSD-3-Clause.
