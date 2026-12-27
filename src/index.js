import app from "./app.js";
import dotev from "dotenv";
const PORT = process.env.PORT || 3000;
import ConnectDB from "./db/index.js";

dotev.config();
ConnectDB();

app.listen(process.env.PORT, () => {
  console.log(
    `Example Server is Running on http://localhost:${process.env.PORT}`
  );
});
