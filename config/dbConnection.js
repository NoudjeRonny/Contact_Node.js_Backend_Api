import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.CONNECTION_STRING);
        console.log("Database connected successfuly", connect.connection.host, connect.connection.name);

    } catch (err) {
        console.log("Database connection error", err);
        process.exit(1);
    }
}
export default connectDB;