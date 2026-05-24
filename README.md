# In-Memory Product CRUD API

RESTful Product CRUD API built with Express.js. Product data is stored in a JavaScript array in server memory, so no database is required.

## Tech Stack

- Node.js
- Express.js
- Joi
- In-memory JavaScript array storage

## Project Structure

```text
.
+-- app/
|   +-- controllers/
|   |   +-- productController.js
|   +-- models/
|   |   +-- Product.js
|   +-- routes/
|   |   +-- productApiRoutes.js
|   +-- utils/
|       +-- createProductSchema.js
|       +-- productStore.js
+-- app.js
+-- package.json
+-- README.md
```

## Installation

```bash
npm install
```

## Run The Server

```bash
npm start
```

For development with auto-restart:

```bash
npm run dev
```

Server runs on:

```text
http://localhost:5000
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get a single product |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

## Create Product

```http
POST /api/products
```

Request body:

```json
{
  "name": "Laptop",
  "description": "Gaming laptop",
  "price": 75000,
  "category": "Electronics",
  "inStock": true
}
```

Successful response:

```json
{
  "status": true,
  "message": "Product Created Successfully",
  "data": {
    "_id": "uuid-value",
    "name": "Laptop",
    "description": "Gaming laptop",
    "price": 75000,
    "category": "Electronics",
    "inStock": true,
    "createdAt": "2026-05-24T00:00:00.000Z",
    "updatedAt": "2026-05-24T00:00:00.000Z"
  }
}
```

## Get All Products

```http
GET /api/products
```

Optional category filter:

```http
GET /api/products?category=Electronics
```

## Get Single Product

```http
GET /api/products/:id
```

## Update Product

```http
PUT /api/products/:id
```

Request body:

```json
{
  "price": 72000,
  "inStock": false
}
```

## Delete Product

```http
DELETE /api/products/:id
```

## Validation

Product validation is handled with Joi.

Required fields when creating a product:

- `name`
- `price`

Optional fields:

- `description`
- `category`
- `inStock`

Allowed categories:

- `Electronics`
- `Clothing`
- `Shoes`
- `Books`
- `Accessories`
- `Other`

## Important Note About In-Memory Storage

Products are stored only while the server is running. If the server restarts, all products are lost because the data is not saved in a database or file.
