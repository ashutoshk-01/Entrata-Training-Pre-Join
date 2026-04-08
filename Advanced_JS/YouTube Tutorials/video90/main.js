const express = require('express')
const app = express()
const port = 3000
const fs = require("fs")
// app.use(express.static("public"))

//MiddleWare 1 - Logger for our application 
  app.use((req, res, next)=>{
    console.log(req.headers)
    req.ashu = 'Hello I am Ashutosh'
    fs.appendFileSync("logs.txt", `${Date.now()} is a ${req.method}\n`)
    console.log(`${Date.now()} is a ${req.method}`)
    // res.send("Hacked by MIddleWare 1")
    next()
  })

 //MiddleWare 2 
  app.use((req, res, next)=>{
    console.log('m2')
    next()
  })

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
    res.send('Hello World!' + req.ashu)
  })
 
  app.get('/contact', (req, res) => {
    res.send('Hello World!')
  })
    
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})