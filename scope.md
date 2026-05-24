📌 Objective:

Build a RESTful API using Express.js that performs CRUD operations on product data stored in-memory (using JavaScript arrays and objects), simulating MongoDB-style operations without a real database.






 Tech Stack:

Backend Framework: Express.js (Node.js)
Storage: In-memory using JavaScript arrays/objects (instead of MongoDB)
Tools: Postman (for API testing), Nodemon (optional for auto-reload)
Languages: JavaScript (Node.js)



Core Features

Create Product-

Add a new product to in-memory storage

Read Products-

Fetch all or a single product by ID

Update Product-

Modify an existing product using ID

Delete Product-

Remove a product using ID




 

API Endpoints

Method

Endpoint

Description

GET

/api/products

List all products

GET

/api/products/:id

Get a single product

POST

/api/products

Create a new product

PUT

/api/products/:id

Update an existing one

DELETE

/api/products/:id

Delete a product




Deliverables

Express server with full CRUD API
Products stored in-memory (array)
Simulated MongoDB-like data structure
Route/controller separation
JSON request/response format
Postman Collection (optional)
Clear README (optional)



 

Future Improvements

Swap in-memory storage with MongoDB
Add validation with Joi or express-validator
Implement pagination & filtering
Add authentication/authorization
 