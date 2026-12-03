const express = require('express');
const path = require('path');
const engine = require('ejs-mate')
const app = express()
const port = 3000
app.engine('ejs', engine);

app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, "public")));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/home', (req, res) => {
  res.render('pages/home')
})

app.get('/about', (req, res) => {
  res.render('pages/about')
})

app.get('/service', (req, res) => {
  res.render('pages/service')
})

app.get('/contact', (req, res) => {
  res.render('pages/contact')
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})