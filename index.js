require('dotenv').config();
const express = require('express');
const { connectToMongoDB } = require('./database/init');
const {service} = require('./models/services')
const path = require('path');
const engine = require('ejs-mate')
const app = express()
const port = 3000
app.engine('ejs', engine);
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get('/', (req, res) => {
  res.send('Hello World!')
})
 
app.get('/home', (req, res) => {
  res.render('pages/home')
})

app.get('/about', (req, res) => {
  res.render('pages/about')
})

app.get('/service/:id', async (req, res) => {
  const { id } = req.params;
  const foundService = await service.findById(id);

  if (!foundService) {
    return res.status(404).send('Service not found');
  }

  res.render('pages/service-card', { service: foundService });
});

app.get('/service', async(req, res) => {
  const services = await service.find();
  res.render('pages/service', { services });

})

app.get('/contact', (req, res) => {
  res.render('pages/contact')
})

app.post('/contact', (req,res)=>{
  console.log(req.body);
  res.redirect('home')
})

app.listen(port, () => console.log(`Example app listening on port ${port}`));

connectToMongoDB().catch((err) => console.error('Mongo failed:', err.message));