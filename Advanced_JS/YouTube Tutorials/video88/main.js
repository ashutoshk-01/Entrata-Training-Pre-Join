// const { createServer } = require('node:http');

// const hostname = '127.0.0.1';
// const port = 3000;

// const server = createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader('Content-Type', 'text/html');
//   res.end('<h1>Hello , Ashutosh Narayan Kirjat</h1>');
// });

// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });


const express = require('express')
const app = express()
const port = 3000

app.use(express.static('public'))
// app.get or app.post or app.put or app.delete(path, handler)
app.get('/', (req, res) => {
  res.send('Hello , Ashutosh Kirjat')
})

app.get('/About', (req, res) => {
  res.send('About Us')
})

app.get('/Contact', (req, res) => {
  res.send('Contact Me')
})

app.get('/Blog', (req, res) => {
  res.send('Hello blog')
})

app.get('/Blog/:slug', (req, res) => {
  //Logic to fetch sluf from the db
  console.log(req.params);
  console.log(req.query); 
  res.send(`hello ${req.params.slug}`)
} )

// app.get('/Blog/intro-to-js', (req, res) => {
//  // Logic to fetch intro js from the db
//   res.send('Hello Javascript')
// })


// app.get('/Blog/intro-to-python', (req, res) => {
//   // Logic to fetch intro python from the db
//    res.send('Hello Python')
//  })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})