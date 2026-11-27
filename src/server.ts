import Express = require("express");
import { connectDB } from "./utils/db";
import app from "./app"

const start = async() => {
    await connectDB();
    
    app.listen(3000, () => {
        console.log("Server is running");
    });
};

start();
