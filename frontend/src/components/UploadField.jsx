import { useState } from "react";
import { Button, IconButton, LinearProgress } from "@mui/material";
import VideoCallIcon from "@mui/icons-material/VideoCall";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CloseIcon from "@mui/icons-material/Close";
import { uploadFile } from "../upload";
import { useFeedback } from "./Feedback";

export default function UploadField({ label, kind, url, onChange }) {
  const { toast } = useFeedback();
  const [pct, setPct] = useState(null);

  const pick = async (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    if (!f.type.startsWith(`${kind}/`)) return toast.error(`Sirf ${kind} file chunein`);
    setPct(0);
    try {
      const r = await uploadFile(f, kind, setPct);
      onChange(r.url, r.public_id);
      toast.success(`${label} upload ho gayi`);
    } catch (x) {
      toast.error(x.response?.data?.error?.message || x.message);
    }
    setPct(null);
  };

  return (
    <div className="my-2 rounded-xl border border-dashed border-indigo-300 bg-indigo-50/40 p-3">
      <div className="flex items-center gap-2">
        <Button component="label" variant="outlined" disabled={pct !== null} startIcon={kind === "video" ? <VideoCallIcon /> : <AddPhotoAlternateIcon />}>
          {url ? `${label} badlein` : `${label} chunein`}
          <input hidden type="file" accept={`${kind}/*`} onChange={pick} />
        </Button>
        {pct !== null && <span className="text-sm text-gray-600">{pct}%</span>}
        {url && pct === null && <IconButton size="small" onClick={() => onChange("", "")}><CloseIcon /></IconButton>}
      </div>
      {pct !== null && <LinearProgress variant="determinate" value={pct} className="!mt-2" />}
      {url && (kind === "video"
        ? <video src={url} controls className="mt-2 w-full max-h-48 rounded-lg bg-black" />
        : <img src={url} alt="" className="mt-2 max-h-40 rounded-lg" />)}
    </div>
  );
}
