import express from "express";
import productApiRoute from "./app/routes/productApiRoutes.js";

const app = express();
const port = 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", productApiRoute);

app.listen(port, () => {
  console.log(`App is running on port: ${port}`);
});
