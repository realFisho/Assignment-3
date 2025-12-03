const path=require("node:path");
const fs=require("node:fs");
const filepath=path.resolve('./data.txt');
const destpath=path.resolve('./dest.txt');

const readstream=fs.createReadStream(filepath);
const writestream=fs.createWriteStream(destpath);
readstream.on('data',(chunk)=>{
    writestream.write(chunk);
    console.log("Copy done");
    
})