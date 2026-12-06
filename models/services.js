const mongoose = require('mongoose');
const { Schema } = mongoose;

const serviceSchema = new Schema({
  title:{
    type:"string",
    require:true,
    trim:true
  },
  description:{
    type:"string",
    require:true,
    trim:true
  },
  price:{
    type:Number,
    require:true,
    trim:true
  },
  img: {
  url: {
    type: String,
    trim: true,
    default: "https://plus.unsplash.com/premium_photo-1661758211006-d41106e4be4d?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    set: (v) => (v === "" ? "https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" : v) 
  }

}});

const service = mongoose.model('service', serviceSchema);
module.exports = {service}