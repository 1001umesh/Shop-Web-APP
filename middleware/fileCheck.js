import path from "path";
import { v4 as uuidv4 } from "uuid";

export const supportedFormats = [".jpg", ".png", ".gif", ".jpeg", ".webp"];

export const fileCheck = async (req, res, next) => {
  try {
    const file = req.files?.image;

    if (!file) {
      return res.status(400).json({ message: "Please upload an image" });
    }

    const files = Array.isArray(file) ? file : [file];
    const imagePaths = [];

    for (const item of files) {
      const ext = path.extname(item.name).toLowerCase();

      if (!supportedFormats.includes(ext)) {
        return res.status(400).json({
          message: "Unsupported file format",
        });
      }

      const imagePath = `${uuidv4()}-${item.name}`;
      imagePaths.push(imagePath);

      await item.mv(`./uploads/${imagePath}`);
    }

    req.imagePath = imagePaths;
    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};



export const updateFileCheck =async (req, res, next) => {
   try {
    const file = req.files?.image;

    if (!file) {
      return res.status(400).json({ message: "Please upload an image" });
    }

    const files = Array.isArray(file) ? file : [file];
    const imagePaths = [];

    for (const item of files) {
      const ext = path.extname(item.name).toLowerCase();

      if (!supportedFormats.includes(ext)) {
        return res.status(400).json({
          message: "Unsupported file format",
        });
      }

      const imagePath = `${uuidv4()}-${item.name}`;
      imagePaths.push(imagePath);

      await item.mv(`./uploads/${imagePath}`);
    }

    req.imagePath = imagePaths;
    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
 
};
