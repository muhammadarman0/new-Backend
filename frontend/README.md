# Frontend (React + Vite + MUI + Tailwind)

1. `.env` mein `VITE_API_URL` apne backend ke URL pe set karein
2. `npm install`
3. `npm run dev`

## Backend mein 3 chhoti fixes (zaroori)
- `productRoutes.js`: `"/updateProduct"` -> `"/updateProduct/:id"` aur `"/deletedProduct"` -> `"/deletedProduct/:id"`
- `userController.js` getMe: `const currentUser = req.body;` -> `const currentUser = req.user;`
