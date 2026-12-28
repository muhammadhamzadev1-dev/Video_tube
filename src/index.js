import app from "./app.js";
import dotev from "dotenv";
import ConnectDB from "./db/index.js";

dotev.config();
// Mongodb call and configration
ConnectDB()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(
        `Example app is running on PORT : localhost:${process.env.port}`
      );
    });
  })
  .catch((error) => {
    console.log("MONGODB DB CONNECTED FAILED !!! ", error);
  });
