
use("crudDB")

// console.log(db)

// db.createCollection("courses")

// db.courses.insertOne({
//     name : "Harry Web Development Course",
//     price : 0,
//     assigments : 10,
//     projects : 45
// })

// db.courses.find()


// db.courses.insertMany(
//     [
//         {
//             "name": "Full Stack Development Bootcamp",
//             "price": 2500,
//             "assignments": 15,
//             "projects": 50
//         },
//         {
//             "name": "Python for Data Science",
//             "price": 2000,
//             "assignments": 12,
//             "projects": 40
//         },
//         {
//             "name": "Machine Learning Masterclass",
//             "price": 3000,
//             "assignments": 18,
//             "projects": 60
//         },
//         {
//             "name": "Java Programming Essentials",
//             "price": 1800,
//             "assignments": 8,
//             "projects": 35
//         },
//         {
//             "name": "C++ Competitive Programming",
//             "price": 1500,
//             "assignments": 20,
//             "projects": 30
//         },
//         {
//             "name": "React.js Frontend Development",
//             "price": 2200,
//             "assignments": 14,
//             "projects": 55
//         },
//         {
//             "name": "Cyber Security Fundamentals",
//             "price": 2700,
//             "assignments": 10,
//             "projects": 48
//         },
//         {
//             "name": "Android App Development with Kotlin",
//             "price": 2300,
//             "assignments": 13,
//             "projects": 42
//         },
//         {
//             "name": "Cloud Computing with AWS",
//             "price": 3200,
//             "assignments": 17,
//             "projects": 58
//         }
// ])


// db.courses.find({price : 0})

// db.courses.find({price : 0}).count()

// db.courses.updateOne({price : 100 }, {$set : {price : 1000} })

// db.courses.updateMany({price : 1000}, {$set : {price : 3000}})

// db.courses.updateMany({price : 3000} , {$set : {price : 1000}})

db.courses.deleteMany({price : 1000})

