# Manas Protein

CSC 317 term project, Part 2 (HTML/CSS with Pug templates).
A store for protein bars and supplements.

## How to run

```
npm install
npm start
```

Then open http://localhost:3000

## Pages

- `/` home
- `/shop` all products
- `/shop/bars`, `/shop/powders` categories
- `/products/<product-name>` product pages
- `/cart` cart
- `/login` log in
- `/profile` profile

## Folders

- `server.js` - Express server and routes
- `data/products.js` - product list
- `views/` - Pug templates (layout, navbar, pages)
- `public/css/` - styles
- `public/images/` - images (products have their own folder)

## Next phase (Part 3)

- Database for products and users
- Real login and sign up
- Working cart and checkout
