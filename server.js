const express = require("express");
const app = express();

app.use(express.json());

let users = [
  { id: 1, name: "Rahul", age: 25, email: "rahul@gmail.com" },
  { id: 2, name: "Anita", age: 17, email: "anita@gmail.com" },
  { id: 3, name: "Rahul", age: 30, email: "rahul2@gmail.com" },
  { id: 4, name: "Kiran", age: 20, email: "kiran@gmail.com" }
];

app.get("/users/search", (req, res) => {
  const name = req.query.name;
  const result = users.filter(user => user.name.toLowerCase() === name.toLowerCase());
  res.json(result);
});

app.get("/users/adults", (req, res) => {
  const adults = users.filter(user => user.age >= 18);
  res.json(adults);
});

app.get("/users/emails", (req, res) => {
  const emails = users.map(user => user.email);
  res.json(emails);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});