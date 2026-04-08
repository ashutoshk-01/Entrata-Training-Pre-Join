const fs = require("fs")

// console.log(fs)

console.log("Starting")
// fs.writeFileSync("a.txt", "Ashutosh is good boy")

fs.writeFile("a2.txt", "Ahutosh is a good boy", ()=>{
    console.log("Done")

    fs.readFile("a.txt", (error, data)=>{
        console.log(error, data.toString())
    })
})

fs.appendFile("a.txt", " He is intelligent", (e, d)=>{
    console.log(d)
})


console.log("Ending")