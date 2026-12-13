import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TextField, Button } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import AuthCard from "../components/AuthCard";
import { useAuth } from "../AuthContext";
import { useFeedback } from "../components/Feedback";
import { useForm, msg } from "../utils";

export default function Login() {
  const { login } = useAuth();
  const { toast } = useFeedback();
  const nav = useNavigate();
  const [v, bind] = useForm({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      await login(v.email, v.password);
      toast.success("Login ho gaya, khush aamdeed!");
      nav("/");
    } catch (x) {
      setErr(x.response?.status === 500 ? "Invalid email or password" : msg(x));
    }
    setBusy(false);
  };

  return (
    <AuthCard title="Login" icon={<LockOutlinedIcon />} err={err}>
      <form onSubmit={submit}>
        <TextField label="Email" type="email" required {...bind("email")} />
        <TextField label="Password" type="password" required {...bind("password")} />
        <Button type="submit" variant="contained" fullWidth disabled={busy} className="!mt-3">
          {busy ? "Please wait..." : "Login"}
        </Button>
      </form>
      <div className="flex justify-between text-sm mt-4">
        <Link to="/forgot" className="text-indigo-600">Forgot password?</Link>
        <Link to="/signup" className="text-indigo-600">Create account</Link>
      </div>
    </AuthCard>
  );
}
