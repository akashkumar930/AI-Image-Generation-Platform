import "dotenv/config";
import express from "express";
import connectDB from "./db.js";


const PORT = process.env.PORT || 4000;

const app = express();

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.get("/users", async (req, res) => {
  try{
    const users = await  UserActivation.find({});
      res.status(200).json({
        success: true,
        message: "Users fetched successfully",
        data: users,
      })
    }catch(error){
      res.status(500).json({
        success: false,
        message: "Failed to fetch users",
        error: error.message
      })
    }
  });

app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on port ${PORT}`);
});