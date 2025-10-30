import mongoose from "mongoose";

export const dbConnection = () => {
    mongoose.connect(process.env.MONGO_URI,{
        dbName:"restaurant"
    }).then(() => {
        console.log("Database connected successfully");
    }).catch((error) => {
        console.log("Some error occured while connecting to the database!",$(error));
    });
};

