# Inventory Management System

## Introduction

The Inventory Management System is a backend application developed using Node.js, Express.js and MongoDB. It is used to manage product details and keep track of available stock.

This project provides APIs to add, view, update and delete products. It also helps in checking low-stock products and viewing inventory details category-wise.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- dotenv

## Project Features

1. **Add Product:** Add new products with details such as name, SKU, category, price and quantity.
2. **View Products:** Get the list of all available products.
3. **Search and Filter:** Search products by name and filter them by category.
4. **Sorting and Pagination:** Sort product records and display them page-wise.
5. **View Product Details:** Get details of a particular product using its ID.
6. **Update Product:** Modify existing product information.
7. **Stock Management:** Increase or decrease the quantity of a product.
8. **Low Stock Report:** Display products whose quantity has reached or fallen below the reorder level.
9. **Category-wise Summary:** Generate an inventory summary using MongoDB aggregation.
10. **Validation and Error Handling:** Handle invalid product data and API errors.

## Project Structure

```text
Inventory-Management-System/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── productController.js
│
├── middleware/
│   └── errorHandler.js
│
├── models/
│   └── Product.js
│
├── routes/
│   └── productRoutes.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/Neha-ruthla/Inventory-Management-System.git
```

**2. Open the project folder**

```bash
cd Inventory-Management-System
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the main project folder and add:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/inventoryDB
```

**5. Start the application**

```bash
npm run dev
```

The server will run at:

`http
