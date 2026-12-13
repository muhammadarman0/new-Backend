import { useEffect, useState } from "react";
import { Button, Chip, Dialog, DialogContent, IconButton, InputAdornment, MenuItem, Rating, Skeleton, TextField, Zoom } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ImageIcon from "@mui/icons-material/Image";
import CloseIcon from "@mui/icons-material/Close";
import { getProducts } from "../api";
import { useFeedback } from "../components/Feedback";
import { msg } from "../utils";

const finalPrice = (p) => Math.round(p.price * (1 - (p.discount || 0) / 100));
const inStock = (p) => p.isAvailable && p.stock > 0;

function Price({ p, big }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className={`font-extrabold text-indigo-700 ${big ? "text-3xl" : "text-xl"}`}>Rs {finalPrice(p)}</span>
      {p.discount > 0 && <span className="line-through text-gray-400 text-sm">Rs {p.price}</span>}
    </div>
  );
}

export default function Products() {
  const { toast } = useFeedback();
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [loading, setLoading] = useState(true);
  const [sel, setSel] = useState(null);

  useEffect(() => {
    getProducts().then((r) => setItems(r.data.data || [])).catch((e) => toast.error(msg(e))).finally(() => setLoading(false));
  }, []);

  const cats = [...new Set(items.map((p) => p.category))];
  const list = items.filter(
    (p) => (!cat || p.category === cat) && `${p.title} ${p.brand} ${(p.tags || []).join(" ")}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div>
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold">Our Products</h1>
          <p className="opacity-90 mt-1">{loading ? "Loading..." : `${list.length} products available`}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 -mt-6">
        <div className="bg-white rounded-2xl shadow-lg p-3 flex flex-col sm:flex-row gap-3 mb-6">
          <TextField
            size="small" fullWidth placeholder="Search products..." value={q} onChange={(e) => setQ(e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
          />
          <TextField select size="small" label="Category" value={cat} onChange={(e) => setCat(e.target.value)} className="sm:w-60">
            <MenuItem value="">All</MenuItem>
            {cats.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </TextField>
        </div>

        {!loading && list.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <ImageIcon sx={{ fontSize: 64 }} />
            <p className="mt-2">Koi product nahi mila</p>
          </div>
        )}

        <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {loading && [...Array(6)].map((_, i) => <Skeleton key={i} variant="rounded" height={340} />)}
          {list.map((p) => (
            <div key={p._id} onClick={() => setSel(p)} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer">
              <div className="relative h-52 overflow-hidden bg-gray-100">
                {p.images?.[0]?.url ? (
                  <img src={p.images[0].url} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300"><ImageIcon sx={{ fontSize: 56 }} /></div>
                )}
                {p.discount > 0 && <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">-{p.discount}%</span>}
                {!inStock(p) && <span className="absolute inset-0 bg-black/50 text-white font-bold flex items-center justify-center">Out of stock</span>}
              </div>
              <div className="p-4 space-y-1">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-bold text-gray-800 line-clamp-1">{p.title}</h3>
                  <Chip size="small" label={p.category} />
                </div>
                <p className="text-sm text-gray-500 line-clamp-2 min-h-[40px]">{p.description}</p>
                <Rating size="small" value={p.rating || 0} readOnly precision={0.5} />
                <Price p={p} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={!!sel} onClose={() => setSel(null)} TransitionComponent={Zoom} fullWidth maxWidth="sm" PaperProps={{ className: "!rounded-3xl overflow-hidden" }}>
        {sel && (
          <DialogContent className="!p-0 relative">
            <IconButton onClick={() => setSel(null)} className="!absolute !top-3 !right-3 !bg-white/90 hover:!bg-white"><CloseIcon /></IconButton>
            {sel.images?.[0]?.url ? (
              <img src={sel.images[0].url} alt={sel.title} className="w-full h-72 object-cover" />
            ) : (
              <div className="h-48 bg-gray-100 flex items-center justify-center text-gray-300"><ImageIcon sx={{ fontSize: 64 }} /></div>
            )}
            <div className="p-6 space-y-3">
              <div className="flex gap-2 flex-wrap">
                <Chip size="small" color="primary" label={sel.category} />
                {sel.brand && <Chip size="small" variant="outlined" label={sel.brand} />}
                <Chip size="small" color={inStock(sel) ? "success" : "error"} label={inStock(sel) ? `In stock (${sel.stock})` : "Out of stock"} />
              </div>
              <h2 className="text-2xl font-extrabold text-gray-800">{sel.title}</h2>
              <Rating value={sel.rating || 0} readOnly precision={0.5} />
              <Price p={sel} big />
              <p className="text-gray-600 whitespace-pre-line">{sel.description}</p>
              {sel.tags?.length > 0 && <div className="flex gap-1 flex-wrap">{sel.tags.map((t) => <Chip key={t} size="small" variant="outlined" label={`#${t}`} />)}</div>}
              <Button fullWidth variant="contained" size="large" disabled={!inStock(sel)} onClick={() => { toast.success(`"${sel.title}" cart mein add ho gaya`); setSel(null); }}>
                Add to cart
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
