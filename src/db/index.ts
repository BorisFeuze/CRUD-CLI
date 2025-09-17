import mongoose from "mongoose";
try {
  await mongoose.connect(process.env.MONGO_URI!, { dbName: "New-Collection" });
  console.log("\x1b[35mDB has been connected successfully!\x1b[0m");
} catch (error) {
  console.log("MongoDB connection error", error);
  process.exit(1);
}
