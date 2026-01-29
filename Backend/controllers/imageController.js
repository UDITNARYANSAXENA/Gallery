import Image from '../models/Image.js';
import cloudinary from '../config/cloudinary.js';
import streamifier from 'streamifier';

// Helper function to handle buffer to Cloudinary stream
const uploadFromBuffer = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    let stream = cloudinary.uploader.upload_stream((error, result) => {
      if (result) resolve(result);
      else reject(error);
    });
    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
};

// 1. Get All Images (with sorting) [cite: 85, 96]
export const getImages = async (req, res) => {
  try {
    const { sort } = req.query;
    let sortBy = { createdAt: -1 }; // Newest First [cite: 86]
    
    if (sort === 'oldest') sortBy = { createdAt: 1 }; // [cite: 87]
    if (sort === 'popular') sortBy = { likeCount: -1 }; // [cite: 88]

    const images = await Image.find().sort(sortBy);
    res.json(images);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
};

// 2. Get Single Image by ID
export const getImageById = async (req, res) => {
  try {
    const image = await Image.findById(req.params.id);
    if (!image) return res.status(404).json({ error: "Image not found" });
    res.json(image);
  } catch (err) {
    res.status(500).json({ error: "Fetch error" });
  }
};

// 3. Upload Image (Admin Only) [cite: 44, 45, 95]
export const uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No image provided" });

    const result = await uploadFromBuffer(req.file.buffer);
    
    const newImage = new Image({
      url: result.secure_url,
      title: req.body.title,
      publicId: result.public_id,
      uploadedBy: req.auth.userId // [cite: 52]
    });

    await newImage.save();
    res.status(201).json(newImage);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Upload failed" });
  }
};

// 4. Delete Image [cite: 56, 95]
export const deleteImage = async (req, res) => {
  try {
    const image = await Image.findById(req.params.id);
    if (!image) return res.status(404).json({ error: "Image not found" });

    // Cloudinary se delete karein
    await cloudinary.uploader.destroy(image.publicId);
    // Database se delete karein
    await Image.findByIdAndDelete(req.params.id);

    res.json({ message: "Image deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
};

export const updateImage = async (req, res) => {
  try {
    const { title } = req.body;
    const imageId = req.params.id;

    // Purani image ka data nikalen
    const existingImage = await Image.findById(imageId);
    if (!existingImage) return res.status(404).json({ error: "Image not found" });

    let updateData = { title };

    // Agar nayi file upload ki gayi hai
    if (req.file) {
      // 1. Purani image Cloudinary se delete karein
      await cloudinary.uploader.destroy(existingImage.publicId);

      // 2. Nayi image upload karein (using buffer helper)
      const result = await uploadFromBuffer(req.file.buffer);
      updateData.url = result.secure_url;
      updateData.publicId = result.public_id;
    }

    const updatedImage = await Image.findByIdAndUpdate(
      imageId,
      updateData,
      { new: true }
    );

    res.json(updatedImage);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Update failed" });
  }
};
// 6. Like / Unlike Image [cite: 80, 97]
export const likeImage = async (req, res) => {
  try {
    const userId = req.auth.userId;
    const image = await Image.findById(req.params.id);
    
    if (!image) return res.status(404).json({ error: "Image not found" });

    if (image.likes.includes(userId)) {
      image.likes = image.likes.filter(id => id !== userId);
    } else {
      image.likes.push(userId);
    }
    
    image.likeCount = image.likes.length;
    await image.save();
    res.json(image);
  } catch (err) {
    res.status(500).json({ error: "Like action failed" });
  }
};