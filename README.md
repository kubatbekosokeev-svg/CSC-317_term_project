# Manas Protein

CSC 317 term project, Group 12: Kubatbek Osokeev, Atai Kalbaev.
An online store for protein bars, protein powders, shakes and supplements.

Built with Node.js, Express, Pug templates and a SQLite database.

## How to run

You need Node.js 22.13 or newer (it has SQLite built in).

```
npm install
npm start
```

Then open http://localhost:3000

The first time the server starts, it creates the database file `db/manas.db`
and fills it with 4 categories and 20 products.

To start over with an empty database (no users, carts or orders):

```
npm run reset-db
```

## Features

- Sign up and log in (passwords are stored as bcrypt hashes)
- Sessions keep you logged in
- Shop, 4 category pages, 20 product pages
- Search by product name, description or category
- Cart saved in the database, so it is still there after logging out
- Change quantities or remove items from the cart
- Checkout with a mock payment (test card 4242 4242 4242 4242)
- Order confirmation and order history on the profile page
- About and FAQ pages, 404 page

## Pages and routes

| Method | URL | What it does |
| --- | --- | --- |
| GET | `/` | Home page |
| GET | `/shop` | All products |
| GET | `/shop/:category` | One category (bars, powders, drinks, essentials) |
| GET | `/products/:slug` | One product |
| GET | `/search?q=` | Search results |
| GET | `/about`, `/faq` | Info pages |
| GET, POST | `/register` | Sign up form / create account |
| GET, POST | `/login` | Log in form / check password |
| GET | `/logout` | Log out |
| GET | `/profile` | Account info and past orders (login required) |
| GET | `/cart` | Cart (login required) |
| POST | `/cart/add` | Add a product to the cart |
| POST | `/cart/update` | Change a quantity |
| POST | `/cart/remove` | Remove a product |
| GET, POST | `/checkout` | Checkout form / place order |
| GET | `/orders/:id` | Order details (only your own orders) |

## Database

File: `db/manas.db`. Tables are defined in `db/schema.sql`.

- `users`: id, username, password_hash, created_at
- `categories`: id, slug, name
- `products`: id, slug, name, category_id, price, size, description, image
- `product_stats`: the numbers on each product page (protein, calories, ...)
- `cart_items`: user_id, product_id, quantity (one row per product per user)
- `orders` and `order_items`: placed orders and what was in them
- `cart_view`: a view that shows every cart with usernames and product names

### Checking a cart in the SQLite shell

```
sqlite3 db/manas.db
```

Then:

```
SELECT * FROM cart_view WHERE username = 'Nina';
```

Or without the view:

```
SELECT p.name, c.quantity
FROM cart_items c
JOIN users u ON u.id = c.user_id
JOIN products p ON p.id = c.product_id
WHERE u.username = 'Nina';
```

Type `.quit` to leave the shell.

## Folders

```
server.js            starts Express, sessions, and connects the routes
db/
  schema.sql         the tables
  database.js        opens db/manas.db, creates tables, adds the products
  reset.js           npm run reset-db
data/products.js     the 20 products used to fill the database
models/              all SQL queries (products, users, cart, orders)
routes/              the URLs (pages, shop, auth, cart)
middleware/auth.js   loads the logged-in user, requireLogin
views/               Pug templates (layout, partials, pages)
public/              CSS and images
```
