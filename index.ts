import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const PORT = 8000;
const app = express();

app.use(express.json());

const getData = () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);
  const filePath = path.join(__dirname, "./db.json");
  const rawData = fs.readFileSync(filePath).toString();

  return rawData;
};

const writeData = (data: string) => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);
  const filePath = path.join(__dirname, "./db.json");
  fs.writeFileSync(filePath, data);
};

app.get("/api", (req, res) => {
  res.status(200).send("Welcome to My API");
});

app.get("/users", (req, res) => {
  const result = JSON.parse(getData());
  res.status(200).send(result.users);
});

app.post("/users", (req, res) => {
  const result = JSON.parse(getData());
  const latestId = result.users[result.users.length - 1].id;
  result.users.push({ id: latestId + 1, name: req.body.name });

  writeData(JSON.stringify(result));
  res.status(200).send({ message: "Add new user success" });
});

app.use((req, res) => res.status(400).send({ message: "route not found" }));

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
