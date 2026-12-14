import axios from "axios";

const cloud = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const preset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

// File seedha Cloudinary pe upload hoti hai (backend se nahi guzarti). kind: "video" | "image"
export const uploadFile = async (file, kind, onProgress) => {
  if (!cloud || !preset)
    throw new Error(
      "Cloudinary set nahi hai: .env mein VITE_CLOUDINARY_* daalein",
    );
  const fd = new FormData();
  fd.append("file", file);
  fd.append("upload_preset", preset);
  const { data } = await axios.post(
    `https://api.cloudinary.com/v1_1/${cloud}/${kind}/upload`,
    fd,
    {
      onUploadProgress: (e) =>
        e.total && onProgress?.(Math.round((e.loaded * 100) / e.total)),
    },
  );
  return { url: data.secure_url, public_id: data.public_id };
};
