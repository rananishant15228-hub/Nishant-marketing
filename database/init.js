const mongoose = require('mongoose')
const {service} = require('../models/services');
const {dataServices} = require('../database/services-data')

const connectToMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("You successfully connected to MongoDB!");
    serverSelectionTimeoutMS: 5000,
    await service.deleteMany({});
    const inserted = await service.insertMany(dataServices);
    console.log(inserted, inserted.length)
  } catch (err) {
    console.dir(err);
  }
};



// Call this only when your application terminates
const disconnectFromMongoDB = async () => {
  await mongoose.connection.close();
};

module.exports = { connectToMongoDB, disconnectFromMongoDB };