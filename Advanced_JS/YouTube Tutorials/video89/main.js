const express = require('express')
const app = express()
const port = 3000
const blog = require('./routes/blog')
const shop = require('./routes/shop')


app.use('/blog', blog)
app.use('/shop', shop)
app.use(express.static("public"))

app.get('/', (req, res) => {
  console.log("Hey this is get request")
  res.send('Hello World2!')
}).post('/', (req, res) => {
  res.send('Hello World post')
  console.log("Hey it's a post request")
}).put('/', (req, res) => {
  res.send('Hello World put')
  console.log("Hey it's a put request")
}).delete('/', (req, res) => {
  res.send('Hello World delete')
  console.log("Hey it's a delete request")
})


app.get('/index', (req, res)=>{
   console.log("This is index")
   res.sendFile('templates/index.html', {root : __dirname})
}) 


app.get('/api', (req, res)=>{
  res.json({a : 1, b:2, c:3, d:4, name: ["ashu", "ak"]})
})  



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})