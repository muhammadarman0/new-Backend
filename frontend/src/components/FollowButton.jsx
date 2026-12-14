import { useState } from "react";
import { Button } from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import api from "../api";
import { useFeedback } from "./Feedback";
import { msg } from "../utils";

export default function FollowButton({ userId, following, onChange, size = "small" }) {
  const { toast } = useFeedback();
  const [busy, setBusy] = useState(false);

  const click = async (e) => {
    e.stopPropagation();
    setBusy(true);
    try {
      const { data } = await api.post(`/api/follow/${userId}`);
      onChange?.(data.data);
      toast.success(data.data.following ? "Follow kar liya" : "Unfollow ho gaya");
    } catch (x) {
      toast.error(msg(x));
    }
    setBusy(false);
  };

  return (
    <Button size={size} disabled={busy} onClick={click} variant={following ? "outlined" : "contained"}
      startIcon={following ? <PersonRemoveIcon /> : <PersonAddIcon />}>
      {following ? "Following" : "Follow"}
    </Button>
  );
}
