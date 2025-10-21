INVENTORY MANAGEMENT SYSTEM (Node.js + Express + React + MySQL)

Instructions:
1. Database:
   - Create a MySQL database named `inventory_db`.
   - Run the SQL in `db/schema.sql` to create the `products` table.

2. Backend:
   - Open a terminal, go to backend folder:
     cd inventory-management/backend
   - Install dependencies:
     npm install
   - Start server:
     npm start
   - Backend runs at: http://localhost:5000

3. Frontend:
   - Open a terminal, go to frontend folder:
     cd inventory-management/frontend
   - Install dependencies:
     npm install
   - Start React app:
     npm start
   - Frontend runs at: http://localhost:3000

Default DB credentials (used in backend/db.js):
  host: localhost
  user: root
  password: (blank)
  database: inventory_db

If your MySQL has a password for root, edit backend/db.js accordingly.

Enjoy! If you want the backend to use ES modules or JWT auth, tell me and I'll update.