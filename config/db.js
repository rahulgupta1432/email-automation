const mongoose = require("mongoose");
const chalk = require("chalk");
require("dotenv").config();

const connectDB = async ()=>{
    try {
        const conn = await mongoose.connect(process.env.PROD_MONGO_URI)
        console.log(chalk.yellow(`mongoDB connected : ${conn.connection.host}`));
    } catch (error) {
        console.log(`Error : ${error}`);
        process.exit(1)
    }
}

module.exports = connectDB
