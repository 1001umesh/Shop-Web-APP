import mongoose from "mongoose";
const productSchema=new mongoose.Schema({
     title: {
    type: String,
    // minLength:[3,"Title Must be at least 3 Character"],
    // maxLength:[100,"Title Should not be graeter the 100"],
    required: true
  },

  detail: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  stock: {
    type: Number,
    required: true
  },

  image: {
    type: Array,
    required: true
  },

  category: {
    type: String,
    // enum:{
    //     values:["men","women","child"],
    //     message:"{VALUE} is not Supported"
    // },
    required: true
  },
  brand: {
    type: String,
    //    enum:{
    //   values: ["apple", "samsung", "oppo", "vivo"],
    //   message: "{VALUE} is not supported"
    // },
    required: true
  }


}, { timestamps: true });

const Product=mongoose.model('Product',productSchema);
export default Product;