# Ari's website

Plain HTML + Tailwind CSS (v3). The built CSS is already in `assets/css/style.css`, so you can upload this folder to GitHub Pages as is.

## Pages
`index.html` (home) · `gallery.html` · `commissions.html` · `friends.html` (Friends’ Shops) · `comics.html` (under construction)

## Changing things
- **Text, prices, links:** edit the `.html` files directly. The shop link is `https://shop.ari-zone.com`.
- **Banner carousel:** in `index.html`, copy one `<li class="w-full shrink-0">…</li>` inside the carousel, change the image (1600×500) and link, and add one more `data-dot` button.
- **Gallery art:** add a thumbnail (~640 px wide) and a large version (~1800 px wide) to `assets/img/gallery/`, then copy an existing `<li>` in `gallery.html`. Use WebP to keep the site fast.
- **Tea Shop category links:** all five cards point at the shop home for now; change each `href`.
- **Momento banner link:** currently `#`; put their store address in `index.html`.

## Rebuilding the CSS (only after changing Tailwind classes)
```
npm install
npm run build
```

## Friends' Shops (`friends.html`)
Each shop is one `<li>` in the grid. To add a friend, copy a `<li>` and change:
- `data-cats`: space separated, any of `posters shirts stickers handmade comics digital`
- `data-ships`: space separated, any of `mexico usa canada europe worldwide` (worldwide shows up in every "Ships to" filter)
- `data-added`: date as `YYYY-MM-DD` (used by "Newest first")
- the visible tags, name, description and links. The shop counter updates by itself. A `data-pinned` card (mine) always stays first.

## Twitch live button
`assets/js/main.js` asks DecAPI (`decapi.me/twitch/uptime/arizonevibes`) every 3 minutes. While you stream, the Twitch chip gets a red outline and a "LIVE" label, and the footer link shows a red "LIVE". To preview it, temporarily swap `arizonevibes` in that URL for a channel that's streaming right now.
