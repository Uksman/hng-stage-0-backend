import "dotenv/config";
import express from "express";
import cors from "cors";
import { classifyName } from "./controllers/classify.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.get("/api/classify", classifyName);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
