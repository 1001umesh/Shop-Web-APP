import path from "path";
import { v4 as uuidv4 } from "uuid";
import { supportedFormats } from "./fileCheck.js";

export const userfileCheck = async (req, res, next) => {
  try {
    const file = req.files?.image;

    if (!file) {
      return res.status(400).json({ message: "Please upload an image" });
    }

    const ext=path.extname(file.name);

      if (!supportedFormats.includes(ext)) {
        return res.status(400).json({
          message: "Unsupported file format",
        });
      }
    
    const imagePath = `${uuidv4()}-${file.name}`;
    await file.mv(`./uploads/${imagePath}`);
    req.imagePath = imagePath;
    next();
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Something went wrong" });
  }
};
