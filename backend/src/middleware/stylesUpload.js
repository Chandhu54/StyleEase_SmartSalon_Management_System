import multer from "multer";

const serviceStorage = multer.diskStorage({
  destination: "./public/services",
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now();
    const ext = file.originalname.substring(file.originalname.lastIndexOf("."));
    cb(null, uniqueSuffix + ext);
  },
});

const serviceFileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/webp",
    "image/svg+xml",
    "image/avif",
    "image/heic",
    "image/heif",
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Invalid image type! Upload PNG/JPG/JPEG/WEBP/SVG/AVIF/HEIC"));
  }
};

const serviceUpload = multer({
  storage: serviceStorage,
  fileFilter: serviceFileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB for service images
});

export default serviceUpload;
