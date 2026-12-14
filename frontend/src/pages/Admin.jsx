import { useEffect, useState } from "react";
import {
  Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Paper,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import api, { getProducts } from "../api";
import { useFeedback } from "../components/Feedback";
import UploadField from "../components/UploadField";
import { useForm, msg } from "../utils";

const empty = { title: "", price: "", description: "", category: "", brand: "", stock: 0, discount: 0, image: "", imagePid: "", video: "", videoPid: "", tags: "" };

export default function Admin() {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const { toast, confirm } = useFeedback();
  const [v, bind, setV] = useForm(empty);

  const load = () => getProducts().then((r) => setItems(r.data.data || [])).catch((e) => toast.error(msg(e)));
  useEffect(() => { load(); }, []);

  const openForm = (p) => {
    setEditId(p?._id || null);
    setV(p ? { ...p, image: p.images?.[0]?.url || "", imagePid: p.images?.[0]?.public_id || "", video: p.videos?.[0]?.url || "", videoPid: p.videos?.[0]?.public_id || "", tags: (p.tags || []).join(", ") } : empty);
    setOpen(true);
  };

  const save = async (e) => {
    e.preventDefault();
    const body = {
      title: v.title, price: Number(v.price), description: v.description, category: v.category, brand: v.brand,
      stock: Number(v.stock), discount: Number(v.discount),
      images: v.image ? [{ url: v.image, public_id: v.imagePid || undefined }] : [],
      videos: v.video ? [{ url: v.video, public_id: v.videoPid || undefined }] : [],
      tags: v.tags.split(",").map((t) => t.trim()).filter(Boolean),
    };
    try {
      if (editId) await api.put(`/api/product/updateProduct/${editId}`, body);
      else await api.post("/api/product/addPorduct", body);
      toast.success(editId ? "Product update ho gaya" : "Product add ho gaya");
      setOpen(false);
      load();
    } catch (x) {
      toast.error(msg(x));
    }
  };

  const remove = async (p) => {
    if (!(await confirm({ title: "Product delete karein?", message: `"${p.title}" hamesha ke liye delete ho jayega.`, confirmText: "Delete", danger: true }))) return;
    try {
      await api.delete(`/api/product/deletedProduct/${p._id}`);
      toast.success("Product delete ho gaya");
      load();
    } catch (x) {
      toast.error(msg(x));
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Manage Products</h1>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => openForm(null)}>Add Product</Button>
      </div>

      <TableContainer component={Paper} className="!rounded-2xl !shadow-lg">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell><TableCell>Category</TableCell><TableCell>Price</TableCell>
              <TableCell>Stock</TableCell><TableCell>Discount</TableCell><TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((p) => (
              <TableRow key={p._id} hover>
                <TableCell>{p.title}</TableCell><TableCell>{p.category}</TableCell><TableCell>Rs {p.price}</TableCell>
                <TableCell>{p.stock}</TableCell><TableCell>{p.discount}%</TableCell>
                <TableCell align="right">
                  <IconButton color="primary" onClick={() => openForm(p)}><EditIcon /></IconButton>
                  <IconButton color="error" onClick={() => remove(p)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
            {items.length === 0 && <TableRow><TableCell colSpan={6} align="center">Koi product nahi</TableCell></TableRow>}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <form onSubmit={save}>
          <DialogTitle>{editId ? "Edit Product" : "Add Product"}</DialogTitle>
          <DialogContent>
            <TextField label="Title" required {...bind("title")} />
            <TextField label="Description" required multiline rows={3} {...bind("description")} />
            <div className="grid grid-cols-2 gap-x-3">
              <TextField label="Price" type="number" required {...bind("price")} />
              <TextField label="Category" required {...bind("category")} />
              <TextField label="Brand" {...bind("brand")} />
              <TextField label="Stock" type="number" {...bind("stock")} />
              <TextField label="Discount %" type="number" {...bind("discount")} />
              <TextField label="Tags (comma se)" {...bind("tags")} />
            </div>
            <UploadField label="Photo" kind="image" url={v.image} onChange={(u, id) => setV((s) => ({ ...s, image: u, imagePid: id }))} />
            <UploadField label="Video" kind="video" url={v.video} onChange={(u, id) => setV((s) => ({ ...s, video: u, videoPid: id }))} />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained">Save</Button>
          </DialogActions>
        </form>
      </Dialog>

    </div>
  );
}
