const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/dbConnection");

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  "/api/auth",
  require("./routes/authenticationRoutes")
);

app.use(
  "/api/products",
  require("./routes/productRoutes")
);

app.listen(process.env.PORT, () => {
  console.log(`Server Running On Port ${process.env.PORT}`);
});