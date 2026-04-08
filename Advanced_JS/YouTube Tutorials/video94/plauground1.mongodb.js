/* global use, db */
// MongoDB Playground
// To disable this template go to Settings | MongoDB | Use Default Template For Playground.
// Make sure you are connected to enable completions and to be able to run a playground.
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.
// The result of the last command run in a playground is shown on the results panel.
// By default the first 20 documents will be returned with a cursor.
// Use 'console.log()' to print to the debug output.
// For more documentation on playgrounds please refer to
// https://www.mongodb.com/docs/mongodb-vscode/playgrounds/

// Select the database to use.
use('sigma');

db.courses.find()

// db.courses.insertMany([
//     {
//         "Name": "Python",
//         "Price": 1500,
//         "Instructor": "Rahul"
//     },
//     {
//         "Name": "C++",
//         "Price": 1800,
//         "Instructor": "Neha"
//     },
//     {
//         "Name": "JavaScript",
//         "Price": 1700,
//         "Instructor": "Vikas"
//     },
//     {
//         "Name": "C#",
//         "Price": 1900,
//         "Instructor": "Anjali"
//     },
//     {
//         "Name": "Ruby",
//         "Price": 1600,
//         "Instructor": "Suresh"
//     },
//     {
//         "Name": "Swift",
//         "Price": 2100,
//         "Instructor": "Meera"
//     },
//     {
//         "Name": "Kotlin",
//         "Price": 2200,
//         "Instructor": "Rohan"
//     },
//     {
//         "Name": "Go",
//         "Price": 1750,
//         "Instructor": "Priya"
//     },
//     {
//         "Name": "Rust",
//         "Price": 2300,
//         "Instructor": "Amit"
//     }
// ]
// )