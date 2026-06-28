import Property from "../models/Property.js";

export const createProperty = async (req, res) => {

  try {

    const property = await Property.create({
      title: req.body.title,
      price: req.body.price,
      location: req.body.location,
      bedrooms: req.body.bedrooms,
      bathrooms: req.body.bathrooms,
      area: req.body.area,
      description: req.body.description,
      image: req.file.filename,
      owner: req.user
    });

    res.json(property);

  } catch (error) {
    res.status(500).json(error);
  }

};

export const getProperties = async (req, res) => {

  const properties = await Property.find().populate("owner","name");

  res.json(properties);
};

export const getProperty = async (req, res) => {

  const property = await Property.findById(req.params.id).populate("owner","name");

  res.json(property);
};
export const deleteProperty = async (req, res) => {

  try {

    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    // Check owner
    if (property.owner.toString() !== req.user) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await property.deleteOne();

    res.json({ message: "Property deleted successfully" });

  } catch (error) {
    res.status(500).json(error);
  }

};

export const getMyProperties = async (req, res) => {

  try {

    const properties = await Property.find({ owner: req.user });

    res.json(properties);

  } catch (error) {
    res.status(500).json(error);
  }

};


export const updateProperty = async (req, res) => {

  try {

    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    // Check if logged-in user owns the property
    if (property.owner.toString() !== req.user) {
      return res.status(403).json({ message: "Not authorized" });
    }

    property.title = req.body.title || property.title;
    property.price = req.body.price || property.price;
    property.location = req.body.location || property.location;
    property.bedrooms = req.body.bedrooms || property.bedrooms;
    property.bathrooms = req.body.bathrooms || property.bathrooms;
    property.area = req.body.area || property.area;
    property.description = req.body.description || property.description;

    const updatedProperty = await property.save();

    res.json(updatedProperty);

  } catch (error) {
    res.status(500).json(error);
  }

};