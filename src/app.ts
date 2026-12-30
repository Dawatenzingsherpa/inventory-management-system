import express, { Application } from "express";
import sequelize, { connectDatabase } from "./database/connection.js";

const app: Application = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("hello world");
});

app.listen(3000, async () => {
  await connectDatabase();
  console.log(`server started at 3000 port `);
});
