-> Clone the Repo 
-> Install the dependency by 'npm install'
-> create a database on supabase and replace the details of the database by your own database details add it in src/config/database.ts since i have hardcoded all values of database u gotta replace all the parametersby your own 
-> once connected to database run test command - 'npm run dev'. Server runs on: http://localhost:3000
-> open Postman for route testing -:
A. POST api/auth/register: remeber to add Admin or Staff in Role since its required 
Headers: Content-Type: application/json
Body (JSON): raw
example : 
{
  "name": "Admin User",
  "email": "admin@test.com",
  "password": "password123",
  "role": "Admin",
  "phone": "+1234567890",
  "city": "Mumbai",
  "country": "India"
}

B. POST api/auth/login: write email & password: and copy the jwt token and keep it safe
C. GET api/users/list:add the token u copied previously in the headers '|token| bearer .........|'  and then send get request (only Admin can request) 

Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN_HERE

D. GET /api/users/:id - u can use name or country to get details just remember to add the token in headers 