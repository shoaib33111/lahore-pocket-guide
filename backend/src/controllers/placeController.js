import Place from "../models/Place.js";

export const getPlaces = async (req, res) => {
  try {
    const { search, area, category } = req.query;
    const filter = {};
    if (search) filter.name = { $regex: search, $options: "i" };
    if (area) filter.area = { $regex: area, $options: "i" };
    if (category) filter.category = { $regex: category, $options: "i" };
    const places = await Place.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ count: places.length, places });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getPlaceById = async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) return res.status(404).json({ message: "Place not found" });
    res.status(200).json({ place });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const createPlace = async (req, res) => {
  try {
    const { name, category, area, address, description, imageUrl } = req.body;
    if (!name || !category || !area || !address || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const place = await Place.create({ name, category, area, address, description, imageUrl: imageUrl || "" });
    res.status(201).json({ message: "Place created", place });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const updatePlace = async (req, res) => {
  try {
    const place = await Place.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!place) return res.status(404).json({ message: "Place not found" });
    res.status(200).json({ message: "Place updated", place });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const deletePlace = async (req, res) => {
  try {
    const place = await Place.findByIdAndDelete(req.params.id);
    if (!place) return res.status(404).json({ message: "Place not found" });
    res.status(200).json({ message: "Place deleted", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
