import { Link } from "react-router-dom";
import { Chip } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import ImageIcon from "@mui/icons-material/Image";
import api from "../api";
import { useFeedback } from "./Feedback";
import { msg } from "../utils";

export const finalPrice = (p) => Math.round(p.price * (1 - (p.discount || 0) / 100));
export const inStock = (p) => p.isAvailable && p.stock > 0;
const videoOf = (p) => p.videos?.[0]?.url;
// Cloudinary video ka .jpg lagao to usi video ka still frame milta hai
const thumbOf = (p) => p.images?.[0]?.url || (videoOf(p)?.includes("res.cloudinary.com") ? videoOf(p).replace(/\.\w+$/, ".jpg") : null);

// optimistic like: pehle UI badlo, phir server se confirm
export function useLike(setItems) {
  const { toast } = useFeedback();
  return async (p) => {
    const set = (liked, n) => setItems((ps) => ps.map((x) => (x._id === p._id ? { ...x, liked, likesCount: n } : x)));
    set(!p.liked, p.likesCount + (p.liked ? -1 : 1));
    try {
      const { data } = await api.post(`/api/likes/${p._id}`);
      set(data.data.liked, data.data.likesCount);
    } catch (e) {
      set(p.liked, p.likesCount);
      toast.error(msg(e));
    }
  };
}

export const bumpComments = (setItems) => (id, d) =>
  setItems((ps) => ps.map((p) => (p._id === id ? { ...p, commentsCount: Math.max(0, p.commentsCount + d) } : p)));

export function LikeButton({ p, onLike }) {
  return (
    <button onClick={(e) => { e.stopPropagation(); onLike(p); }} className="flex items-center gap-1 text-gray-600 hover:text-red-500 transition">
      {p.liked ? <FavoriteIcon className="!text-red-500" /> : <FavoriteBorderIcon />}
      <span className="font-semibold">{p.likesCount}</span>
    </button>
  );
}

export default function PostCard({ p, onOpen, onLike }) {
  const video = videoOf(p);
  const thumb = thumbOf(p);
  return (
    <div onClick={() => onOpen(p)} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer">
      <div className="relative h-52 overflow-hidden bg-gray-900">
        {thumb ? (
          <img src={thumb} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
        ) : video ? (
          <video src={video} muted preload="metadata" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500"><ImageIcon sx={{ fontSize: 56 }} /></div>
        )}
        {video && <PlayCircleIcon className="!absolute !text-6xl !text-white/90 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-lg" />}
        {p.discount > 0 && <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">-{p.discount}%</span>}
        {!inStock(p) && <span className="absolute inset-0 bg-black/50 text-white font-bold flex items-center justify-center">Out of stock</span>}
      </div>
      <div className="p-4 space-y-1">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-bold text-gray-800 line-clamp-1">{p.title}</h3>
          <Chip size="small" label={p.category} />
        </div>
        {p.author && (
          <Link to={`/u/${p.author._id}`} onClick={(e) => e.stopPropagation()} className="text-xs text-indigo-600 hover:underline">@{p.author.username}</Link>
        )}
        <p className="text-sm text-gray-500 line-clamp-2 min-h-[40px]">{p.description}</p>
        <div className="flex items-end justify-between pt-1">
          <div>
            <span className="text-xl font-extrabold text-indigo-700">Rs {finalPrice(p)}</span>
            {p.discount > 0 && <span className="line-through text-gray-400 text-sm ml-2">Rs {p.price}</span>}
          </div>
          <div className="flex items-center gap-3">
            <LikeButton p={p} onLike={onLike} />
            <span className="flex items-center gap-1 text-gray-600"><ChatBubbleOutlineIcon fontSize="small" />{p.commentsCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
