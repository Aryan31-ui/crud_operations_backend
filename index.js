const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const fs = require("fs");
const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended : true}));
const connection = mysql.createConnection({
  host: 'localhost',
  user: "root",
  database: "sqlprac",
  password: "Aryan@123"
});

let generateRandomUser = () => ([
  faker.string.uuid(),
  faker.internet.username(),
  faker.internet.email(),
  faker.internet.password(),
]);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
const port = 8080;
app.listen(port, (req,res) => {
  console.log("app is listening on port : 8080");
});

app.get("/", (req, res) => {
  let q = `SELECT count(*) FROM user`;
  try{
  connection.query(q, (err,result) => {
  if(err) throw err;
  let count = result[0]["count(*)"];
  res.render("home.ejs", {count});
  console.log(result);
  });
  }catch(err){
  console.log(err);
  res.send("some error occured");
  }
});

app.get("/user", (req, res) => {
  let q = `SELECT * FROM user`;
  try{
  connection.query(q, (err,users) => {
  if(err) throw err;
  res.render("showusers.ejs", {users});
  });
  }catch(err){
  console.log(err);
  res.send("some error occured");
  }
});

app.get("/user/:id/edit", (req,res) => {
  let {id} = req.params;
  let q = `SELECT * FROM user WHERE id='${id}'`;
  try{
  connection.query(q, (err,result) => {
  if(err) throw err;
  let user = result[0];
  res.render("edit.ejs", {user});
  });
  }catch(err){
  console.log(err);
  res.send("some error occured");
  }
});

app.patch("/user/:id",(req,res) => {
  let {id} = req.params;
  let {password : formpass, username : newusername } = req.body;
  let q = `SELECT * FROM user WHERE id='${id}'`;
  try{
  connection.query(q, (err,result) => {
  if(err) throw err;
  let user = result[0];
  if(formpass != user.password){
    res.send("wrong password!");
  }else{
    let q2 = `update user set username = '${newusername}' where id='${id}'`;
    connection.query(q2, (err,result) =>{
      if(err) throw err;
      res.redirect("/user");
    })
  }
  });
  }catch(err){
  console.log(err);
  res.send("some error occured");
  }
});

app.get("/users/new",(req,res) => {
  res.render("form.ejs");
});

app.post("/users", (req, res) => {
  let id = faker.string.uuid();
  let { username, email, password } = req.body;

  let q = `INSERT INTO user (id, username, email, password)
           VALUES ('${id}', '${username}', '${email}', '${password}')`;

  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      res.redirect("/user");
    });
  } catch (err) {
    console.log(err);
    res.send("some error occured");
  }
});
 app.get("/user/:id/delete", (req,res) => {
  let {id} = req.params;
  res.render("delete.ejs",{id});
 })

app.delete("/user/:id" ,(req,res) => {
  let {id} = req.params;
  let {password} = req.body;
  let q = `SELECT * FROM user where id='${id}'`;
  try{
  connection.query(q, (err,result) => {
  if(err) throw err;
  let user = result[0];
  if(password != user.password){
    res.send("wrong password!");
  }else{
    let q2 = `DELETE from user where id='${id}'`;
    connection.query(q2, (err,result) =>{
      if(err) throw err;
      res.redirect("/user");
    })
  }
  });
  }catch(err){
  console.log(err);
  res.send("some error occured");
  }

});


