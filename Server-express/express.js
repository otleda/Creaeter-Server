const express = require("express");
const app = express();

const port = 3000;
app.get("/home", (req, res) => {
  res.contentType("application/html");
  res.status(200).send("<h1>Hello</h1>");
});

app.get("/users", (req, res) => {
  const users = [
    { Name: "Jonh", Age: "40" },
    { Name: "Marie", Age: "42" },
  ];
  res.status(200).json(users);
});

app.listen(port, () => {
  console.log(`Rodando com express na porta : ${port} !!`);
});
