# COTTON — Premium T-Shirt Storefront

A premium, minimal T-shirt storefront where the product fills the screen and everything else stays out of the way.

**Live website:** https://cotton-hazel.vercel.app

## Features

- Full-screen product slider for 9 T-shirt styles (arrows, dots, swipe, keyboard and scroll)
- Colour swatches and size selection (XS–XXL) with stock states
- Front / Rear / Side / On Model / Fabric views for every style
- Collection gallery with category filters and sorting
- Search across styles, colours and fits
- Favourites and a working bag with quantities, totals and free-shipping progress
- Size guide with inches / centimetres toggle
- Fully responsive — desktop and mobile layouts

## Tech

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Project structure

```
index.html      Page markup
css/styles.css  All styles
js/app.js       Product data and storefront logic
assets/         Product images (front / rear / side / on-model, per colour)
```

## Run locally

Serve the folder with any static server, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Deploy

The site is a static folder — deploy it as-is on Vercel, Netlify or any static host. The live deployment runs on Vercel: https://cotton-hazel.vercel.app
