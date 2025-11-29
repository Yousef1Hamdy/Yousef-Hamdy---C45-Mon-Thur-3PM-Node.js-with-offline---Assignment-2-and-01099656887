"use strict";
// 1. Write a function that logs the current file path and directory.
const path = require("node:path");
const fs = require("fs");

function logCurrentPath() {
  console.log("Current Directory:", __dirname);
  console.log("Current File Path:", __filename);

  console.log(`{File: "${__filename}" , Dir: "${__dirname}"}`);
}
logCurrentPath();

// 2. Write a function that takes a file path and returns its file name.
function getFileName(filePath) {
  const fileName = path.basename(filePath);
  console.log(fileName);
}
getFileName("/Users/Yousef/Desktop/rout/Sessions/week-2/setion2/data.txt");

// 3. Write a function that builds a path from an object
// format containing directory, file name, and extension.
function buildPathFromObject(pathObj = {}) {
  const { dir, name, ext } = pathObj;
  const fullPath = path.format({ dir: dir, name: name, ext: ext });
  console.log(fullPath);
}

buildPathFromObject({
  dir: "/Users/Yousef/Desktop/rout/Sessions/week-2/setion2",
  name: "data",
  ext: ".txt",
});

// 4. Write a function that returns the file extension from a given file path.
function getFileExtension(filePath) {
  const fileExt = path.extname(filePath);
  console.log(fileExt);
}
getFileExtension("data.txt");

// 5. Write a function that parses a given path and returns its name and ext.
function parsePath(filePath) {
  const parsedPath = path.parse(filePath);
  console.log({ name: parsedPath.name, ext: parsedPath.ext });
}
parsePath("Task2/data.txt");

// 6. Write a function that checks whether a given path is absolute.
function isAbsolutePath(filePath) {
  const isAbsolute = path.isAbsolute(filePath);
  console.log(isAbsolute);
}
const filePath = __filename;
isAbsolutePath(filePath);
isAbsolutePath("Task2/data.txt");

// 7. Write a function that joins multiple segments
function joinPathSegments(...segments) {
  const joinedPath = path.join(...segments);
  console.log(joinedPath);
}
joinPathSegments(__dirname, "images", "one.jpg");
// .. to go back to parent directory
joinPathSegments(__dirname, "..", "..", "week-1", "module.js");

// 8. Write a function that resolves a relative path to an absolute one.
function resolveToAbsolutePath(...segments) {
  const absolutePath = path.resolve(...segments);
  console.log(absolutePath);
}
resolveToAbsolutePath("images", "one.jpg");
// resolveToAbsolutePath('/images', 'one.jpg');
// resolveToAbsolutePath('module.js');

// 9. Write a function that joins two paths.
function joinTwoPaths(path1, path2) {
  const joinedPath = path.join(path1, path2);
  console.log(joinedPath);
}
joinTwoPaths(__dirname, "images/one.jpg");

// 10. Write a function that deletes a file asynchronously.
// function deleteFileAsync(filePath) {
//   fs.unlink(filePath, (err) => {
//     if (err) {
//       console.error("Error deleting file:", err.message);
//       return;
//     }
//     const fileName = path.basename(filePath);
//     console.log(`The "${fileName}" is deleted .`);
//   });
// }
// deleteFileAsync(path.join(__dirname, "data.txt"));

// using promises

const fs2 = require("fs/promises");

async function deleteFileAsync(filePath) {
  const fileName = path.basename(filePath);

  try {
    await fs2.unlink(filePath);

    console.log(` The "${fileName}" is deleted successfully.`);
  } catch (err) {
    console.error(` Error deleting file "${fileName}":`, err.message);
  }
}

deleteFileAsync(path.join(__dirname, "data.txt"));

// =======================================

// 11. Write a function that creates a folder synchronously.
// function createFolderSync(folderPath) {
//   try {
//     if (!fs.existsSync(folderPath)) {
//       fs.mkdirSync(folderPath);
//       console.log(` Folder "${folderPath}" created successfully.`);
//     } else {
//       console.log(` Folder "${folderPath}" already exists.`);
//     }
//   } catch (err) {
//     console.error(` Error creating folder "${folderPath}":`, err.message);
//   }
// }

// createFolderSync(path.join(__dirname, "newFolder"));

// use promises

function createFolderSync(folderPath) {
  try {
    fs.mkdirSync(folderPath, { recursive: true });

    console.log(` Folder "${folderPath}" ensured to be present.`);
  } catch (err) {
    console.error(` Error ensuring folder "${folderPath}":`, err.message);
  }
}

createFolderSync(path.join(__dirname, "newFolder"));

// 12. Create an event emitter that listens for a "start" event and logs a welcome message.
const EventEmitter = require("events");
const myEmitter = new EventEmitter();
myEmitter.on("start", () => {
  console.log("Welcome event triggered!");
});
myEmitter.emit("start");

// 13. Emit a custom "login" event with a username parameter.
myEmitter.on("login", (username) => {
  console.log(`User  logged in : ${username} .`);
});
myEmitter.emit("login", "Yousef");

// Read a file synchronously and log its contents.
function readFileContentSync(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf8");
    console.log(`the file content => "${content.trim()}"`);
  } catch (err) {
    console.error(`Error reading file synchronously: ${err.message}`);
  }
}
readFileContentSync(path.join(__dirname, "text.txt"));

// 15. Write asynchronously to a file.
async function writeFileContentAsync(filePath, data) {
  try {
    await fs2.writeFile(filePath, data, "utf8");
    console.log(` Data written to file "${filePath}" successfully.`);
  } catch (err) {
    console.error(` Error writing to file "${filePath}":`, err.message);
  }
}
writeFileContentAsync(
  path.join(__dirname, "text.txt"),
  "Hello, This is write asynchronously."
);

// 16. Check if a directory exists.
function checkDirectoryExists(dirPath) {
  try {
    const exists = fs.existsSync(dirPath);
    console.log(` Directory "${dirPath}" exists: ${exists}`);
  } catch (err) {
    console.error(` Error checking directory "${dirPath}":`, err.message);
  }
}
checkDirectoryExists(path.join(__dirname, "newFolder"));

// 17. Write a function that returns the OS platform and CPU architecture.

const os = require("os");
function logOSInfo() {
  const platform = os.platform();
  const architecture = os.arch();

  console.log({ platform, architecture });
}
logOSInfo();
