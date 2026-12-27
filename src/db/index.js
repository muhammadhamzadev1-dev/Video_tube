import mongoose from "mongoose";
import { DB_Name } from "../constants.js";
async function ConnectDB() {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URL}/${DB_Name}`
    );
    console.log(
      `\n mongoDB Connected !! DB HostL${connectionInstance.connection.host}`
    );
  } catch (error) {
    console.error("MONGODB CONNECTION error", error);
    process.exit(1);
  }
}

export default ConnectDB;
