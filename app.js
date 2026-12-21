'use strict';
const fs = require('node:fs');
function cat(fileName) {
  fs.readFile(fileName, 'utf-8', (err, data) => {
    if (err) {
      console.error(err);
    }
    console.log(data);
  });
}

cat(process.argv[2]);
