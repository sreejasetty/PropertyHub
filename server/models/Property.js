import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
{
  title: String,

  price: Number,

  location: String,

  bedrooms: Number,

  bathrooms: Number,

  area: Number,

  description: String,

  image: String,   // property image filename

  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
   isSold: {
    type: Boolean,
    default: false
  },

  // ✅ NEW FIELD: Who bought the property
  soldTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null
  }
},
{ timestamps: true }
);

export default mongoose.model("Property", propertySchema);