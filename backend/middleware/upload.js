import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

// ESM __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Absolute path — always resolves to backend/uploads/scrap
const uploadDir = path.join(__dirname, '..', 'uploads', 'scrap');

// Create folder if missing
fs.mkdirSync(uploadDir, { recursive: true });

console.log('📁 Multer upload dir:', uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    console.log('📥 Multer destination called for:', file.originalname);
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const uniqueName = `${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}${extension}`;

    console.log('💾 Multer saving as:', uniqueName);
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

export default upload;