const mongoose = require('mongoose');
const { Schema } = mongoose;

const contactSchema = new Schema({
  name:{
    type:String,
    require:true,
    trim:true
  },
  phone:{
    type:Number,
    require:true,
    trim:true
  },message:{
    type:String,
    require:true,
    trim:true

}});

const contact = mongoose.model('contact', contactSchema);
module.exports = {contact}