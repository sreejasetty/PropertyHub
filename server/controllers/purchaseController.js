import PurchaseRequest from "../models/PurchaseRequest.js";
import Property from "../models/Property.js";

export const createRequest = async (req,res)=>{

  try{

    const propertyId = req.body.propertyId;
    const buyerId = req.user;

    // check if request already exists
    const existingRequest = await PurchaseRequest.findOne({
      buyer: buyerId,
      property: propertyId
    });

    if(existingRequest){
      return res.status(400).json({
        message:"You have already requested this property"
      });
    }

    const property = await Property.findById(propertyId);

    const request = await PurchaseRequest.create({
      buyer: buyerId,
      seller: property.owner,
      property: propertyId
    });

    res.json(request);

  }catch(err){
    res.status(500).json(err);
  }

};
export const getMyRequests = async (req,res)=>{

  const requests = await PurchaseRequest
  .find({buyer:req.user})
  .populate("property");

  res.json(requests);

};

export const getSellerRequests = async(req,res)=>{

  const requests = await PurchaseRequest
  .find({seller:req.user})
  .populate("property")
  .populate("buyer","name email");

  res.json(requests);

};

export const updateRequestStatus = async (req, res) => {
  try {

    const request = await PurchaseRequest.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    console.log("STATUS:", req.body.status); // 🔍 DEBUG

    if (req.body.status === "Accepted") {

      console.log("MARKING PROPERTY SOLD"); // 🔍 DEBUG

      await Property.findByIdAndUpdate(request.property, {
        isSold: true,
        soldTo: request.buyer
      });

    }

    res.json(request);

  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};

export const acceptRequest = async (req, res) => {
  try {

    // ✅ FIX MODEL NAME
    const request = await PurchaseRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    // ✅ Update request status
    request.status = "accepted";
    await request.save();

    // ✅ UPDATE PROPERTY
    await Property.findByIdAndUpdate(request.property, {
      isSold: true,
      soldTo: request.buyer
    });

    res.json({ message: "Request accepted & property sold" });

  } catch (error) {
    console.log(error); // 👈 add this
    res.status(500).json(error);
  }
};