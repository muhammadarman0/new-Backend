import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TextField, Button } from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import AuthCard from "../components/AuthCard";
import api from "../api";
import { useForm, msg } from "../utils";

export default function Signup() {
  const nav = useNavigate();
  const [v, bind] = useForm({ username: "", email: "", age: "", password: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    if (v.password.length < 8) return setErr("Password kam az kam 8 characters ka ho");
    setBusy(true);
    try {
      const body = { username: v.username, email: v.email, password: v.password };
      if (v.age) body.age = Number(v.age);
      await api.post("/api/users/signup", body);
      nav(`/verify?email=${encodeURIComponent(v.email)}`);
    } catch (x) {
      setErr(msg(x));
    }
    setBusy(false);
  };

  return (
    <AuthCard title="Sign up" icon={<PersonAddIcon />} err={err}>
      <form onSubmit={submit}>
        <TextField label="Username (min 3)" required inputProps={{ minLength: 3 }} {...bind("username")} />
        <TextField label="Email" type="email" required {...bind("email")} />
        <TextField label="Age (optional)" type="number" {...bind("age")} />
        <TextField label="Password (min 8)" type="password" required {...bind("password")} />
        <Button type="submit" variant="contained" fullWidth disabled={busy} className="!mt-3">
          {busy ? "Please wait..." : "Sign up"}
        </Button>
      </form>
      <p className="text-sm mt-4 text-center">
        Pehle se account hai? <Link to="/login" className="text-indigo-600">Login</Link>
      </p>
    </AuthCard>
  );
}
