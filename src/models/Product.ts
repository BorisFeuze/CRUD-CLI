import { Schema, model } from "mongoose";

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Please enter name"],
    },
    stock: {
      type: Number,
      required: [true, "Please enter stock quantity"],
    },
    price: {
      type: Number,
      required: [true, "please enter price of one Item"],
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

const Product = model("product", productSchema);

export default Product;
