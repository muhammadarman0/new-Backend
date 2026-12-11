import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Paper, TextField, Alert } from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import VerifiedIcon from "@mui/icons-material/Verified";
import api from "../api";
import { useAuth } from "../AuthContext";
import { useForm, msg } from "../utils";

export default function Profile() {
  const { user, loadUser, logout } = useAuth();
  const nav = useNavigate();
  const [v, bind] = useForm({ username: user?.username || "", age: user?.age || "" });
  const [confirm, setConfirm] = useState(false);
  const [note, setNote] = useState(null);

  const save = async (e) => {
    e.preventDefault();
    try {
      const body = { username: v.username };
      if (v.age) body.age = Number(v.age);
      await api.put("/api/users", body);
      await loadUser();
      setNote({ s: "success", m: "Profile update ho gayi" });
    } catch (x) {
      setNote({ s: "error", m: msg(x) });
    }
  };

  const del = async () => {
    try {
      await api.delete("/api/users");
      logout();
      nav("/signup");
    } catch (x) {
      setConfirm(false);
      setNote({ s: "error", m: msg(x) });
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <Paper className="!p-6">
        <h1 className="text-2xl font-bold mb-1">My Profile</h1>
        <p className="text-gray-600 mb-2">{user?.email}</p>
        <div className="flex gap-2 mb-3">
          <Chip size="small" label={user?.role || "student"} />
          {user?.isEmailVerified && <Chip size="small" color="success" icon={<VerifiedIcon />} label="Verified" />}
        </div>
        {note && <Alert severity={note.s} className="!mb-2">{note.m}</Alert>}
        <form onSubmit={save}>
          <TextField label="Username" required {...bind("username")} />
          <TextField label="Age" type="number" {...bind("age")} />
          <Button type="submit" variant="contained" startIcon={<SaveIcon />} className="!mt-3" fullWidth>Save</Button>
        </form>
        <Button color="error" startIcon={<DeleteForeverIcon />} className="!mt-3" fullWidth onClick={() => setConfirm(true)}>
          Delete account
        </Button>
      </Paper>

      <Dialog open={confirm} onClose={() => setConfirm(false)}>
        <DialogTitle>Account delete karein?</DialogTitle>
        <DialogContent>Ye action wapis nahi ho sakta.</DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirm(false)}>Cancel</Button>
          <Button color="error" onClick={del}>Delete</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
