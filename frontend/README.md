# Frontend (React + Vite + MUI + Tailwind)

1. `.env` mein `VITE_API_URL` apne backend (Vercel) URL pe set karein
2. `yarn` phir `yarn dev`

## Video / Photo upload (Cloudinary - free)
File seedha Cloudinary pe upload hoti hai (Vercel backend pe video nahi ja sakti, limit ~4.5MB).
1. cloudinary.com pe free account banayen -> Dashboard se **Cloud name** copy karein
2. Settings -> Upload -> **Upload presets** -> Add -> *Signing mode: Unsigned* -> save -> preset ka naam copy karein
3. `.env` mein:
   VITE_CLOUDINARY_CLOUD_NAME=aap_ka_cloud_name
   VITE_CLOUDINARY_UPLOAD_PRESET=aap_ka_preset
4. `yarn dev` dobara chalayen (env badalne ke baad restart zaroori hai)
(Free plan mein video max ~100MB)
