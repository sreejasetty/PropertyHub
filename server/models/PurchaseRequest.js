import mongoose from "mongoose";

const purchaseRequestSchema = new mongoose.Schema({

  buyer:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  seller:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  property:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Property"
  },

  status:{
    type:String,
    enum:["Pending","Accepted","Rejected"],
    default:"Pending"
  }

},{timestamps:true});

purchaseRequestSchema.index(
  { buyer:1, property:1 },
  { unique:true }
);

export default mongoose.model("PurchaseRequest",purchaseRequestSchema);