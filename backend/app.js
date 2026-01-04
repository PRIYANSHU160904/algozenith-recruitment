require("dotenv").config();

const express = require("express");

const sequelize = require("./util/db");

const Application = require("./models/application");

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

app.post("/submit", (req, res, next) => {
  const errors = {};
  const domains = [
    "Social Media Manager",
    "Photographer",
    "Video Editor",
    "Graphic Designer",
    "Marketing Team Member",
    "Web Manager",
  ];

  if (!req.body.name.trim()) errors.name = "Name cannot be empty.";
  if (!req.body.roll.trim()) errors.roll = "Roll number cannot be empty.";
  if (!req.body.email.trim()) errors.email = "Email cannnot be empty.";
  else if (!req.body.email.includes("@")) errors.email = "Invalid email.";
  if (!domains.includes(req.body.domain)) errors.domain = "Invalid domain.";

  if (Object.keys(errors).length !== 0) {
    return res.status(400).json({
      message: "Validation Failed.",
      errors: errors,
    });
  }

  Application.create(req.body)
    .then(() => {
      res.status(201).json({
        message: "Application Submitted Successfully.",
        application: req.body,
      });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).json({
        message: "Something went wrong.",
      });
    });
});

sequelize
  .sync()
  .then(() => {
    const PORT = process.env.PORT || 8080;
    app.listen(PORT);
  })
  .catch((err) => {
    console.log(err);
  });
