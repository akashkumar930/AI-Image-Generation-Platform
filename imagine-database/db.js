import mongoose from "mongoose";

const URI = process.env.MONGODB_URI;
const connectDB = async () => {
    try {
        mongoose.connection.on("connected", () => {
            console.log("Connected to MongoDB");
        });

        mongoose.connection.on("error", (err) => {
            console.log("Error connecting to MongoDB", err.message);
        });

        await mongoose.connect(URI);
    } catch (error) {
        console.log("Failed to connect with db",error.message); 
        process.exit(1);
    }
}

export default connectDB;