import { useNavigate } from "react-router-dom";
import { Avatar, Button, Chip, TextField } from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import VerifiedIcon from "@mui/icons-material/Verified";
import api from "../api";
import { useAuth } from "../AuthContext";
import { useFeedback } from "../components/Feedback";
import { useForm, msg } from "../utils";

export default function Profile() {
  const { user, loadUser, logout } = useAuth();
  const { toast, confirm } = useFeedback();
  const nav = useNavigate();
  const [v, bind] = useForm({ username: user?.username || "", age: user?.age || "" });

  const save = async (e) => {
    e.preventDefault();
    try {
      const body = { username: v.username };
      if (v.age) body.age = Number(v.age);
      await api.put("/api/users", body);
      await loadUser();
      toast.success("Profile update ho gayi");
    } catch (x) {
      toast.error(msg(x));
    }
  };

  const del = async () => {
    const ok = await confirm({ title: "Account delete karein?", message: "Ye action wapis nahi ho sakta.", confirmText: "Delete", danger: true });
    if (!ok) return;
    try {
      await api.delete("/api/users");
      logout();
      toast.info("Account delete ho gaya");
      nav("/signup");
    } catch (x) {
      toast.error(msg(x));
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 mt-6">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 h-24" />
        <div className="px-6 pb-6 -mt-10">
          <Avatar sx={{ width: 80, height: 80, fontSize: 32 }} className="!bg-white !text-indigo-600 border-4 border-white shadow-lg">
            {(user?.username || user?.email || "U")[0].toUpperCase()}
          </Avatar>
          <h1 className="text-2xl font-extrabold mt-2">{user?.username}</h1>
          <p className="text-gray-500">{user?.email}</p>
          <div className="flex gap-2 my-3">
            <Chip size="small" color="primary" label={user?.role || "student"} />
            {user?.isEmailVerified && <Chip size="small" color="success" icon={<VerifiedIcon />} label="Verified" />}
          </div>
          <form onSubmit={save}>
            <TextField label="Username" required {...bind("username")} />
            <TextField label="Age" type="number" {...bind("age")} />
            <Button type="submit" variant="contained" startIcon={<SaveIcon />} className="!mt-3" fullWidth size="large">Save changes</Button>
          </form>
          <Button color="error" startIcon={<DeleteForeverIcon />} className="!mt-2" fullWidth onClick={del}>Delete account</Button>
        </div>
      </div>
    </div>
  );
}
