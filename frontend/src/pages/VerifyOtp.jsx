import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { TextField, Button } from "@mui/material";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import AuthCard from "../components/AuthCard";
import api from "../api";
import { useForm, msg } from "../utils";

export default function VerifyOtp() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const [v, bind] = useForm({ email: params.get("email") || "", otp: "" });
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("Email pe OTP bheja gaya hai, yahan likhein.");

  const verify = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await api.post("/api/auth/verify-otp", { email: v.email, otp: v.otp });
      setOk("Email verify ho gayi! Login page pe ja rahe hain...");
      setTimeout(() => nav("/login"), 1200);
    } catch (x) {
      setOk("");
      setErr(msg(x));
    }
  };

  const resend = async () => {
    setErr("");
    try {
      await api.post("/api/auth/resend-otp", { email: v.email });
      setOk("Naya OTP bhej diya gaya hai.");
    } catch (x) {
      setOk("");
      setErr(msg(x));
    }
  };

  return (
    <AuthCard title="Verify Email" icon={<MarkEmailReadIcon />} err={err} ok={ok}>
      <form onSubmit={verify}>
        <TextField label="Email" type="email" required {...bind("email")} />
        <TextField label="OTP" required {...bind("otp")} />
        <Button type="submit" variant="contained" fullWidth className="!mt-3">Verify</Button>
      </form>
      <Button onClick={resend} fullWidth className="!mt-2">OTP dobara bhejein</Button>
    </AuthCard>
  );
}
