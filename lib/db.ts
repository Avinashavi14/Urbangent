import { error } from "console";
import mongoose from "mongoose";

let isConnected = false;

export async  function connect(){
    if(isConnected){
        console.log("Using existing Database connection")
        return;
    }

    if(!process.env.MONGO_URI){
        throw new Error("Please define your MONGO_URI in .env file")
    }

    try {
        
        await mongoose.connect(process.env.MONGO_URI,{
            dbName: "Urbangent"
        });

        isConnected = true;

        const connection = mongoose.connection;

        connection.on("connected", ()=>{
            console.log("Database connected Sucessfully")
        });

        connection.on("error" , ()=>{
            console.log("Database not Connected" , error);
            process.exit(1);
        })

    } catch (error) {
        console.error("Database not connecting");
        process.exit(1)
    }
}