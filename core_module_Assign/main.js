
// 1. Write a function that logs the current file path and directory.


// function logCurrentFilePath() {
//     const filePath = __filename;
//     const dirPath = __dirname;
//     console.log({ File: filePath, Dir: dirPath });
// }
// logCurrentFilePath();




//2.  Write a function that takes a file path and returns its file name.


function getFileName(filePath) {
    return filePath.split('/').pop();
}   
getFileName('/user/files/report.pdf'); 



// 3. Write a function that builds a path from an object


function buildPath({ dir, name, ext }) {
    return `${dir}/${name}${ext}`;
}
buildPath({ dir: "/folder", name: "app", ext: ".js" });





//4. Write a function that returns the file extension from a given file path.


function getFileExtension(filePath) {
    return filePath.substring(filePath.lastIndexOf('.'));
}   
getFileExtension('/docs/readme.md');





// 5. Write a function that parses a given path and returns its name and ext.


function parsePath(filePath) {
    const name = filePath.split('/').pop().split('.').shift();
    const ext = getFileExtension(filePath);
    return { name, ext };
}
parsePath('/home/app/main.js');




// 6. Write a function that checks whether a given path is absolute.


function isAbsolutePath(filePath) {
    return filePath.startsWith('/');
}   
isAbsolutePath('/home/user/file.txt');






// 7. Write a function that joins multiple segments


function joinPath(...segments) {
    return segments.join('/');
}
joinPath("src", "components", "App.js");            






// 8. Write a function that resolves a relative path to an absolute one.


function resolveRelativePath(relativePath) {
    const path = require('path');
    return path.resolve(relativePath);
}   
resolveRelativePath('./main.js');




// 9. Write a function that joins two paths.


function joinTwoPaths(path1, path2) {
    return `${path1}/${path2}`;
}   
joinTwoPaths('/folder1', 'folder2/file.txt');




// 10. Write a function that deletes a file asynchronously


// function deleteFileAsync(filePath) {
//     const fs = require('fs');
//     return new Promise((resolve, reject) => {
//         fs.unlink(filePath, (err) => {
//             if (err) {
//                 reject(err);
//             } else {
//                 console.log(`The file ${filePath.split('/').pop()} is deleted.`);
//                 resolve();
//             }
//         });
//     });
// }
// deleteFileAsync('/core_module_Assign/new js')







// 11. Write a function that creates a folder synchronously.


// function createFolderSync(folderPath) { 
    
//     const fs = require('fs');
//     try {
//         fs.mkdirSync(folderPath);
//         console.log("Success");
//     } catch (err) {
//         console.error(err);
//     }   
// }
// createFolderSync('newFolder');




// 12. Create an event emitter that listens for a "start" event and logs a welcome message.


const EventEmitter = require('events');
const emitter = new EventEmitter();

emitter.on('start', () => {
    console.log('Welcome event triggered!');
});

emitter.emit('start');



//13. Emit a custom "login" event with a username parameter.


emitter.on('login', (username) => {
    console.log(`User logged in: ${username}`);
});
emitter.emit('login', 'Hagar');





// 14. Read a file synchronously and log its contents.

const fs = require('fs');

function readFileSync(filePath) {   
    return fs.readFileSync(filePath, 'utf8');
}
readFileSync('./new js/note.txt');
console.log(readFileSync('./new js/note.txt'));





// 15. Write asynchronously to a file.


function writeFileSync(filePath, content) {
    fs.writeFileSync(filePath, content);
}
writeFileSync('./new js/async.txt', 'Async save');




// 16. Check if a directory exists. 


function checkDirectoryExists(dirPath) {
    return fs.existsSync(dirPath);
}   
checkDirectoryExists('./new js');





// 17. Write a function that returns the OS platform and CPU architecture.

function getOSInfo() {
    return {
        platform: process.platform,
        arch: process.arch
    };
}
console.log(getOSInfo());






// 18. Use a readable stream to read a file in chunks and log each chunk.


function readLargeFile(filePath) {
    const stream = fs.createReadStream(filePath);
    stream.on('data', (chunk) => {
        console.log(chunk.toString());
    });
}
readLargeFile('./new js/note.txt');





//19. Use readable and writable streams to copy content from one file to another.


function copyFileUsingStreams(sourcePath, destPath) {
    const readStream = fs.createReadStream(sourcePath);
    const writeStream = fs.createWriteStream(destPath);

    readStream.pipe(writeStream);
}
copyFileUsingStreams('./new js/note.txt', './new js/dest.txt');






//20. Create a pipeline that reads a file, compresses it, and writes it to another file.


function compressFile(inputPath, outputPath) {
    const zlib = require('zlib');
    const readStream = fs.createReadStream(inputPath);
    const writeStream = fs.createWriteStream(outputPath);
    const gzip = zlib.createGzip();

    readStream.pipe(gzip).pipe(writeStream);
}

compressFile('./new js/note.txt', './new js/note.txt.gz');