# Inventory Management System

A simple backend project made using Node.js, Express.js, MongoDB and Mongoose. It helps manage products and their stock details.

## Main Features

- Add, view, update and delete products
- Search products by name
- Filter products by category
- Sort and paginate product records
- Increase or decrease product stock
- View products with low stock
- Get category-wise inventory summary
- Product validation and error handling

## Requirements

- Node.js
- MongoDB
- Postman (for API testing)

## How to Run

1. Open this project folder in VS Code.
2. Install the required packages:

   ```bash
   npm install
   ```

3. Create a file named `.env` in the main folder and add:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/inventoryDB
   ```

4. Make sure MongoDB is running.
5. Start the server:

   ```bash
   npm run dev
   ```

The server will run at `http://localhost:5000`.

## API Routes

Base URL: `http://localhost:5000/api/products`

| Method | Route | Purpose |
|---|---|---|
| POST | `/` | Add a product |
| GET | `/` | Get all products |
| GET | `/:id` | Get product by ID |
| PUT | `/:id` | Update product details |
| PATCH | `/:id/stock` | Adjust product stock |
| DELETE | `/:id` | Delete a product |
| GET | `/low-stock` | View low-stock products |
| GET | `/summary` | Category-wise summary |

## Example Product

```json
{
  "name": "Wireless Mouse",
  "sku": "ELEC-MOU-101",
  "category": "Electronics",
  "price": 599,
  "quantity": 25,
  "reorderLevel": 5,
  "supplier": "ABC Store"
}
```

For stock adjustment, send a JSON body such as:

```json
{
  "change": 5
}
```

A positive value increases stock and a negative value decreases stock.
