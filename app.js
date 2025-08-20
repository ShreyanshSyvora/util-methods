import { read, write } from "./utility.js";
import path from 'path';
import { fileURLToPath } from "url";
import os from 'os';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filepath = path.join(__dirname , "data.json");

try{
const data = await read(filepath);
console.log(data);

data.age = 18;
await write(filepath, data);
} catch(err){
    console.log("Error.");
}



// console.log(__filename);
// console.log(__dirname);


//console.log(os.homedir());
