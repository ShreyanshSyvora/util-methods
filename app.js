import { read, write } from "./utility.js";
// import path from 'path';
// import { fileURLToPath } from "url";
// import os from 'os';


try{
const data = await read("./data.json");
console.log(data);

data.age = 18;
await write("./data.json", data);
} catch(err){
    console.log("Error", err);
}

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// console.log(__filename);
// console.log(__dirname);


//console.log(os.homedir());
