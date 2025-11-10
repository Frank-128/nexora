# 🛒 Nexora Cart Backend (Express + MongoDB)

A lightweight **Express.js + MongoDB** backend for managing products, shopping cart, and checkout operations.  
It provides RESTful APIs for listing products, adding/removing items from the cart, computing totals, and generating mock checkout receipts.

---

## 🚀 Features

- **GET /api/products** → Fetch mock product list (5–10 items)  
- **POST /api/cart** → Add product to cart `{ productId, qty }`  
- **DELETE /api/cart/:id** → Remove specific cart item  
- **GET /api/cart** → Retrieve cart items with computed total  
- **POST /api/cart/checkout** → Generate mock receipt (total + timestamp)

---

## 🧱 Tech Stack

- **Node.js** + **Express.js** — REST API framework  
- **MongoDB** + **Mongoose** — Database and ODM  
- **dotenv** — Environment variable management  
- **CORS** — Cross-origin request handling  

---

## ⚙️ Setup & Installation

```bash
git clone <repo-url>
cd backend
npm install
