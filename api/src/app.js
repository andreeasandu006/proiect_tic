require("dotenv").config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const sheltersRouter = require("./routes/shelters");
const animalsRouter = require("./routes/animals");
const authRouter = require("./routes/auth");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.use("/api/shelters", sheltersRouter);
app.use("/api/animals", animalsRouter);
app.use("/api/auth", authRouter);

app.get("/api/health", (request, response) => {
  response.status(200).json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`Serverul rulează la http://localhost:${port}`);
});
