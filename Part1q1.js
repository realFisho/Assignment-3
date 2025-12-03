const path=require("node:path");
const fs=require("node:fs");
const filepath=path.resolve('./big.txt');

const readstream=fs.createReadStream(filepath,{encoding:"utf-8"});
readstream.on('data',(chunk)=>{
    console.log("================================================");
    console.log({chunk});
    console.log("================================================");   
});