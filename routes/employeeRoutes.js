const express = require("express");
const router = express.Router();

let employees = [
  { id: 1, name: "Elvis", designation: "Developer", location: "Kochi", salary: 50000 },
  { id: 2, name: "Ben", designation: "Designer", location: "Kottayam", salary: 45000 },
  { id: 3, name: "John", designation: "Manager", location: "Thrissur", salary: 60000 }
];

let currentId = employees.length;

router.get("/home", (req, res) => {
  res.render("home", { employees });
});

router.get("/add", (req, res) => {
  res.render("add");
});

router.post("/add", (req, res) => {
  const { name, designation, location, salary } = req.body;
  const newEmployee = {
    id: ++currentId,
    name,
    designation,
    location,
    salary: parseInt(salary)
  };
  employees.push(newEmployee);
  res.redirect("/api/home");
});

router.post("/delete/:id", (req, res) => {
  const { id } = req.params;
  employees = employees.filter(emp => emp.id != id);
  res.redirect("/api/home");
});

router.get("/update/:id", (req, res) => {
  const { id } = req.params;
  const employee = employees.find(emp => emp.id == id);
  res.render("update", { employee });
});

router.post("/update/:id", (req, res) => {
  const { id } = req.params;
  const { name, designation, location, salary } = req.body;

  employees = employees.map(emp =>
    emp.id == id
      ? { id: emp.id, name, designation, location, salary: parseInt(salary) }
      : emp
  );

  res.redirect("/api/home");
});

module.exports = router;
