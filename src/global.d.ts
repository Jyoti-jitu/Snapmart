import { Connection } from "mongoose"
//due to hot reloading eatch time new connection make server slow 
declare global {
    var mongoose : {
        con : Connection | null ,
        promise : Promise <Connection> | null
    }
}
 
declare module '*.css';
declare module '*.scss';


export {}