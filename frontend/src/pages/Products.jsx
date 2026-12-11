import { useEffect, useState } from "react";
import { Card, CardContent, CardMedia, Chip, MenuItem, Rating, TextField, CircularProgress, Alert, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ImageIcon from "@mui/icons-material/Image";
import { getProducts } from "../api";
import { msg } from "../utils";

export default function Products() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    getProducts().then((r) => setItems(r.data.data || [])).catch((e) => setErr(msg(e))).finally(() => setLoading(false));
  }, []);

  const cats = [...new Set(items.map((p) => p.category))];
  const list = items.filter(
    (p) => (!cat || p.category === cat) && `${p.title} ${p.brand} ${(p.tags || []).join(" ")}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <TextField
          size="small" fullWidth placeholder="Search products..." value={q} onChange={(e) => setQ(e.target.value)}
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
        />
        <TextField select size="small" label="Category" value={cat} onChange={(e) => setCat(e.target.value)} className="sm:w-60">
          <MenuItem value="">All</MenuItem>
          {cats.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </TextField>
      </div>

      {loading && <div className="text-center p-10"><CircularProgress /></div>}
      {err && <Alert severity="error">{err}</Alert>}
      {!loading && !err && list.length === 0 && <p className="text-center text-gray-500 p-10">Koi product nahi mila.</p>}

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => {
          const final = p.price * (1 - (p.discount || 0) / 100);
          return (
            <Card key={p._id} className="flex flex-col">
              {p.images?.[0]?.url ? (
                <CardMedia component="img" image={p.images[0].url} alt={p.title} className="h-48 object-cover" />
              ) : (
                <div className="h-48 bg-gray-200 flex items-center justify-center text-gray-400"><ImageIcon fontSize="large" /></div>
              )}
              <CardContent className="flex-1 space-y-1">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-semibold text-lg">{p.title}</h3>
                  <Chip size="small" label={p.category} />
                </div>
                {p.brand && <p className="text-xs text-gray-500">{p.brand}</p>}
                <p className="text-sm text-gray-600 line-clamp-2">{p.description}</p>
                <Rating size="small" value={p.rating || 0} readOnly precision={0.5} />
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-indigo-700">Rs {Math.round(final)}</span>
                  {p.discount > 0 && (
                    <>
                      <span className="line-through text-gray-400 text-sm">Rs {p.price}</span>
                      <Chip size="small" color="success" label={`${p.discount}% off`} />
                    </>
                  )}
                </div>
                <Chip size="small" variant="outlined" color={p.isAvailable && p.stock > 0 ? "success" : "error"} label={p.isAvailable && p.stock > 0 ? `In stock (${p.stock})` : "Out of stock"} />
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
