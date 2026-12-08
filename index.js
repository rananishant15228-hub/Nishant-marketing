require('dotenv').config();
const express = require('express');
const { connectToMongoDB } = require('./database/init');
const {service} = require('./models/services')
const {contact} = require('./models/contact')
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

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
});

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
  res.render('pages/contact',{ sent: req.query.sent === '1' })
})

app.post('/contact', async (req, res) => {
  const { name, phone, message } = req.body;

  try {
    await contact.create({ name, phone, message });
  } catch (err) {
    console.error('Save failed:', err);
    return res.status(500).send('Could not send your enquiry. Please try again.');
  }

  transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: 'New website enquiry',
    text: `Name: ${name}\nPhone: ${phone}\nMessage: ${message}`
  })
    .then(() => console.log('Email sent'))
    .catch(err => console.error('Email failed:', err.message));

res.redirect('/contact?sent=1');
});

app.listen(port, () => console.log(`Example app listening on port ${port}`));

connectToMongoDB().catch((err) => console.error('Mongo failed:', err.message));