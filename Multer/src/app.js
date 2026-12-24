import express from "express";
import multer from "multer";

const app = express();

app.use(express.json());

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },

//   filename: (req, file, cb) => {
//     cb(null, `${Date.now()}-${file.originalname}`);
//   },
// });

const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 1 * 1024 * 1024,
  },
});

const uploadProfileFiles = upload.fields([
  {
    name: "profilePicture",
    maxCount: 1,
  },
  {
    name: "resume",
    maxCount: 1,
  },
]);

app.post("/user-detail", uploadProfileFiles, (req, res) => {
  const profilePicture = req.files.profilePicture?.[0];

  const resume = req.files.resume?.[0];

  res.status(200).json({
    status: true,
    message: "profile and resume are upload",
    profilePicture,
    resume,
  });
});

app.post("/upload", upload.single("photo"), (req, res) => {
  const photo = req.file;
  console.log(req.body);
  if (!photo) {
    res.status(400).json({
      status: false,
      message: "file are required",
    });
  }
  console.log("req file -->", photo);
  res.status(200).json({
    status: true,
    message: "file upload successfully",
  });
});

app.post("/uploads", upload.array("photos", 2), (req, res) => {
  const photo = req.files;
  console.log(req.body);
  if (!photo) {
    res.status(400).json({
      status: false,
      message: "file are required",
    });
  }
  console.log("req file -->", photo);
  res.status(200).json({
    status: true,
    message: "file upload successfully",
  });
});
app.listen("3000", () => {
  console.log("server runing on port 3000");
});
