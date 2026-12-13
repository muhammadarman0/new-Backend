import { useEffect } from "react";
import { Avatar } from "@mui/material";
import { useFeedback } from "./Feedback";

// err / ok ab popup (toast) ban kar dikhte hain
export default function AuthCard({ title, icon, err, ok, children }) {
  const { toast } = useFeedback();
  useEffect(() => { if (err) toast.error(err); }, [err]);
  useEffect(() => { if (ok) toast.success(ok); }, [ok]);

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-gradient-to-br from-indigo-100 via-white to-purple-100">
      <div className="w-full max-w-md bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-white p-8">
        <div className="text-center mb-5">
          <Avatar sx={{ width: 56, height: 56 }} className="!mx-auto !bg-gradient-to-br !from-indigo-600 !to-purple-600 shadow-lg">{icon}</Avatar>
          <h1 className="text-2xl font-extrabold mt-3 text-gray-800">{title}</h1>
        </div>
        {children}
      </div>
    </div>
  );
}
