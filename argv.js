// this will handle inputs while running the file and can write new files or delete existing files 
const path = require('path');
const fs = require('fs');
const input = process.argv;
const objLn = Object.keys(input).length;
const dirName = path.join(__dirname , 'files');



/*  for( let i=2 ; i<5  ; i++){
  
  fs.unlinkSync(dirName+input[i]);
  console.log(input[i] + 'added');
}*/

fs.writeFileSync('/home/sahlyu/Documents/node-app/promises.js', "/empty");
fs.readFile( '/home/sahlyu/Documents/Dronekit-dkitx/dkitx/refs/dronekit-python/dronekit/__init__.port.py','utf8', (err,item) => {
    console.log(item);
  })











