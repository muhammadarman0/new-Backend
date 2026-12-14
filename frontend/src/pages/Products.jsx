import { useEffect, useState } from "react";
import { InputAdornment, MenuItem, Skeleton, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ImageIcon from "@mui/icons-material/Image";
import api from "../api";
import PostCard, { useLike, bumpComments } from "../components/PostCard";
import PostDialog from "../components/PostDialog";
import { useFeedback } from "../components/Feedback";
import { msg } from "../utils";

export default function Products() {
  const { toast } = useFeedback();
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [loading, setLoading] = useState(true);
  const [selId, setSelId] = useState(null);
  const like = useLike(setItems);

  useEffect(() => {
    api.get("/api/profile/feed").then((r) => setItems(r.data.data || [])).catch((e) => toast.error(msg(e))).finally(() => setLoading(false));
  }, []);

  const cats = [...new Set(items.map((p) => p.category))];
  const list = items.filter(
    (p) => (!cat || p.category === cat) && `${p.title} ${p.brand} ${p.author?.username || ""} ${(p.tags || []).join(" ")}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div>
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold">Our Products</h1>
          <p className="opacity-90 mt-1">{loading ? "Loading..." : `${list.length} posts available`}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 -mt-6">
        <div className="bg-white rounded-2xl shadow-lg p-3 flex flex-col sm:flex-row gap-3 mb-6">
          <TextField size="small" fullWidth placeholder="Search products ya admin..." value={q} onChange={(e) => setQ(e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }} />
          <TextField select size="small" label="Category" value={cat} onChange={(e) => setCat(e.target.value)} className="sm:w-60">
            <MenuItem value="">All</MenuItem>
            {cats.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </TextField>
        </div>

        {!loading && list.length === 0 && (
          <div className="text-center py-20 text-gray-400"><ImageIcon sx={{ fontSize: 64 }} /><p className="mt-2">Koi post nahi mili</p></div>
        )}

        <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {loading && [...Array(6)].map((_, i) => <Skeleton key={i} variant="rounded" height={340} />)}
          {list.map((p) => <PostCard key={p._id} p={p} onOpen={(x) => setSelId(x._id)} onLike={like} />)}
        </div>
      </div>

      <PostDialog post={items.find((p) => p._id === selId)} onClose={() => setSelId(null)} onLike={like} onCommentsChange={bumpComments(setItems)} />
    </div>
  );
}
