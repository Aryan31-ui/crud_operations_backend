User Management System (Node.js + Express + MySQL)

A basic CRUD (Create, Read, Update, Delete) web application built using Node.js, Express.js, EJS, and MySQL. This project allows users to be created, viewed, updated, and deleted with password verification for secure operations.

Tech Stack:

Node.js – JavaScript runtime environment
Express.js – Web framework for building RESTful APIs
EJS – Templating engine for dynamic views
MySQL – Relational database
@faker-js/faker – Generates random user IDs
method-override – Enables PATCH and DELETE methods in forms

Features:

View total number of users on homepage
Display all users
Add new user
Edit username (with password verification)
Delete user (with password verification)
RESTful routing structure

Project Structure:

project-folder/
│── views/
│ ├── home.ejs
│ ├── showusers.ejs
│ ├── form.ejs
│ ├── edit.ejs
│ ├── delete.ejs
│── index.js
│── package.json

Routes:

GET / → Show total user count
GET /user → Display all users
GET /users/new → Show form to create new user
POST /users → Insert new user into database
GET /user/:id/edit → Show edit form
PATCH /user/:id → Update username after password verification
GET /user/:id/delete → Show delete confirmation form
DELETE /user/:id → Delete user after password verification

Database Schema:

Table Name: user
Columns:
id (Primary Key, UUID)
username (VARCHAR)
email (VARCHAR)
password (VARCHAR)

Installation & Setup:
Clone the repository
Run npm install
Configure MySQL connection inside the project
Create a database and user table
Start the server using node index.js
Open browser and visit http://localhost:8080

Learning Outcomes:

Understanding of CRUD operations
Working with Express routing
Connecting Node.js with MySQL
Using EJS for dynamic rendering
Implementing method override for PATCH and DELETE

Future Improvements:

Hash passwords using bcrypt
Add proper authentication
Implement input validation
Improve UI styling
This project demonstrates backend fundamentals and RESTful API design using Node.js and MySQL.
