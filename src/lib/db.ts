import { error } from "console";
import mongoose from "mongoose";
import { Playwrite_DE_LA_Guides } from "next/font/google";

const mongodbUrl = process.env.MONGODB_URL ;
if(!mongodbUrl){
    throw new Error("DB Error")
}


let cached = global.mongoose 
if(!cached){
    cached = global.mongoose = {con : null ,promise : null}
}

const connectDB = async()=>{
    if(cached.con){
        return cached.con
    }
    if(!cached.promise){
        cached.promise = mongoose.connect(mongodbUrl).then((con)=>
            con.connection
        )
    }
    try {
        const con = await cached.promise
        return con
    }
    catch(error){
        console.log(error);

    }
}

export default connectDB ;