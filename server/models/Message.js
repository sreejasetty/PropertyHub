import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({

  sender:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  receiver:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  property:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Property"
  },

  text: String

},{timestamps:true});

export default mongoose.model("Message", messageSchema);