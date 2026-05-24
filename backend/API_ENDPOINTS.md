# Marketplace MVP API Endpoints

## Base URL: `http://localhost:5001`

### Home Routes
- `GET /` - Get all stores and items
- `GET /items` - Get all items
- `GET /items/:id` - Get item by ID with store name

### Authentication Routes (`/auth`)
- `POST /auth/store/register` - Register new store
- `POST /auth/store/login` - Store login
- `POST /auth/client/register` - Register new client
- `POST /auth/client/login` - Client login

### Store Routes (`/stores`)
- `GET /stores` - Get all stores
- `GET /stores/search?q=name&location=city` - Search stores by name or location
- `GET /stores/:id` - Get store by ID with items
- `GET /stores/:id/profile` - Get store profile
- `PUT /stores/:id` - Update store profile
- `DELETE /stores/:id` - Delete store

### Item Routes (`/items`)
- `GET /items` - Get all items (from home routes)
- `GET /items/:id` - Get item by ID (from home routes)
- `GET /items/filter?minPrice=X&maxPrice=Y&store=id&search=name` - Filter items
- `GET /items/store/:storeId` - Get items by store
- `POST /items` - Create item (requires store ID)
- `PUT /items/:id` - Update item
- `DELETE /items/:id` - Delete item

### Client Routes (`/clients`)
- `GET /clients/:id/profile` - Get client profile
- `PUT /clients/:id` - Update client profile
- `DELETE /clients/:id` - Delete client

### Order Routes (`/orders`)
- `POST /orders` - Create order
- `GET /orders/:id` - Get order by ID
- `GET /orders/client/:clientId` - Get orders by client
- `GET /orders/store/:storeId` - Get orders by store
- `PUT /orders/:id/status` - Update order status
- `PUT /orders/:id/review` - Add review to order

## Example Request Bodies

### Store Registration
```json
{
  "name": "Feira Orgânica",
  "description": "Frutas e legumes frescos",
  "basedIn": "Fortaleza, CE",
  "email": "feira@example.com",
  "password": "senha123",
  "contact": {
    "cellPhone": "85 99999-9999",
    "instagramUrl": "@feiraoganica",
    "personalWebsiteUrl": "https://example.com"
  }
}
```

### Create Item
```json
{
  "name": "Maçã Fuji",
  "description": "Maçãs frescas importadas",
  "unitaryPrice": 5.99,
  "store": "store_id_here"
}
```

### Create Order
```json
{
  "store": "store_id_here",
  "client": "client_id_here",
  "content": [
    {
      "item": "item_id_here",
      "quantity": 2
    }
  ],
  "modifiers": [
    {
      "label": "Delivery",
      "value": 5.00
    }
  ]
}
```

## Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## TODO
- Implement password hashing with bcrypt
- Implement JWT authentication
- Add request validation middleware
- Add authentication middleware for protected routes
