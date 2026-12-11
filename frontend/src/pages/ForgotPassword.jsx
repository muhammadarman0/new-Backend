import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TextField, Button } from "@mui/material";
import LockResetIcon from "@mui/icons-material/LockReset";
import AuthCard from "../components/AuthCard";
import api from "../api";
import { useForm, msg } from "../utils";

export default function ForgotPassword() {
  const nav = useNavigate();
  const [v, bind] = useForm({ email: "", code: "", newPassword: "", confirmPassword: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      if (!sent) {
        await api.post("/api/auth/forgotPasswordOTP", { email: v.email });
        setSent(true);
        setOk("Code email pe bhej diya gaya hai.");
      } else {
        // backend mein "password" field ke andar email wala code jata hai
        await api.post("/api/auth/updatePassword", {
          email: v.email,
          password: v.code,
          newPassword: v.newPassword,
          confirmPassword: v.confirmPassword,
        });
        setOk("Password update ho gaya! Login karein...");
        setTimeout(() => nav("/login"), 1200);
      }
    } catch (x) {
      setOk("");
      setErr(msg(x));
    }
  };

  return (
    <AuthCard title="Forgot Password" icon={<LockResetIcon />} err={err} ok={ok}>
      <form onSubmit={submit}>
        <TextField label="Email" type="email" required disabled={sent} {...bind("email")} />
        {sent && (
          <>
            <TextField label="Email wala code" required {...bind("code")} />
            <TextField label="New password" type="password" required {...bind("newPassword")} />
            <TextField label="Confirm password" type="password" required {...bind("confirmPassword")} />
          </>
        )}
        <Button type="submit" variant="contained" fullWidth className="!mt-3">
          {sent ? "Password change karein" : "Code bhejein"}
        </Button>
      </form>
      <p className="text-sm mt-4 text-center"><Link to="/login" className="text-indigo-600">Login pe wapis</Link></p>
    </AuthCard>
  );
}
