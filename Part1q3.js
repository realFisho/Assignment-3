const {createGzip} = require("node:zlib")
const path=require("node:path");
const fs=require("node:fs");
const filepath=path.resolve('./data.txt');
const destpath=path.resolve('./dest.txt.gz');

const readstream=fs.createReadStream(filepath);
const writestream=fs.createWriteStream(destpath);

const zip = createGzip();
readstream.pipe(zip).pipe(writestream);