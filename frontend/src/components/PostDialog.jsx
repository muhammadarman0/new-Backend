import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Avatar, Button, Chip, CircularProgress, Dialog, IconButton, TextField, Zoom } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import SendIcon from "@mui/icons-material/Send";
import ImageIcon from "@mui/icons-material/Image";
import api from "../api";
import { useAuth } from "../AuthContext";
import { useFeedback } from "./Feedback";
import FollowButton from "./FollowButton";
import { LikeButton, finalPrice, inStock } from "./PostCard";
import { msg, timeAgo } from "../utils";

export default function PostDialog({ post, onClose, onLike, onCommentsChange }) {
  const { user, isAdmin } = useAuth();
  const { toast, confirm } = useFeedback();
  const [list, setList] = useState(null);
  const [text, setText] = useState("");
  const [fs, setFs] = useState(null); // author follow state
  const pid = post?._id;
  const aid = post?.author?._id;
  const mine = String(aid) === String(user?._id);

  useEffect(() => {
    if (!pid) return;
    setList(null); setText(""); setFs(null);
    api.get(`/api/comments/product/${pid}?limit=50`).then((r) => setList(r.data.data.comments)).catch((e) => { setList([]); toast.error(msg(e)); });
    if (aid && !mine) api.get(`/api/follow/${aid}/stats`).then((r) => setFs(r.data.data)).catch(() => {});
  }, [pid]);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const { data } = await api.post(`/api/comments/product/${pid}`, { text });
      setList((l) => [data.data, ...l]);
      setText("");
      onCommentsChange(pid, 1);
    } catch (x) {
      toast.error(msg(x));
    }
  };

  const del = async (c) => {
    if (!(await confirm({ title: "Comment delete karein?", message: "Ye comment hamesha ke liye hat jayega.", confirmText: "Delete", danger: true }))) return;
    try {
      await api.delete(`/api/comments/${c._id}`);
      setList((l) => l.filter((x) => x._id !== c._id));
      onCommentsChange(pid, -1);
      toast.success("Comment delete ho gaya");
    } catch (x) {
      toast.error(msg(x));
    }
  };

  const video = post?.videos?.[0]?.url;
  const img = post?.images?.[0]?.url;

  return (
    <Dialog open={!!post} onClose={onClose} TransitionComponent={Zoom} fullWidth maxWidth="md" PaperProps={{ className: "!rounded-3xl overflow-hidden" }}>
      {post && (
        <div className="flex flex-col md:flex-row md:h-[80vh]">
          <div className="md:w-3/5 bg-black flex items-center justify-center">
            {video ? <video src={video} poster={img} controls className="w-full max-h-[50vh] md:max-h-full" />
              : img ? <img src={img} alt={post.title} className="w-full max-h-[50vh] md:max-h-full object-contain" />
              : <div className="h-48 text-gray-500 flex items-center"><ImageIcon sx={{ fontSize: 64 }} /></div>}
          </div>

          <div className="md:w-2/5 flex flex-col min-h-0 relative">
            <IconButton onClick={onClose} className="!absolute !top-2 !right-2"><CloseIcon /></IconButton>

            <div className="p-5 pb-3 space-y-2 border-b">
              {post.author && (
                <div className="flex items-center gap-2 pr-10">
                  <Avatar sx={{ width: 32, height: 32 }} className="!bg-indigo-600">{post.author.username[0].toUpperCase()}</Avatar>
                  <Link to={`/u/${post.author._id}`} onClick={onClose} className="font-semibold text-gray-800 hover:underline flex-1">@{post.author.username}</Link>
                  {fs && <FollowButton userId={aid} following={fs.isFollowing} onChange={(r) => setFs((s) => ({ ...s, isFollowing: r.following }))} />}
                </div>
              )}
              <h2 className="text-xl font-extrabold text-gray-800">{post.title}</h2>
              <div className="flex gap-2 flex-wrap">
                <Chip size="small" color="primary" label={post.category} />
                <Chip size="small" color={inStock(post) ? "success" : "error"} label={inStock(post) ? `In stock (${post.stock})` : "Out of stock"} />
              </div>
              <div>
                <span className="text-2xl font-extrabold text-indigo-700">Rs {finalPrice(post)}</span>
                {post.discount > 0 && <span className="line-through text-gray-400 text-sm ml-2">Rs {post.price}</span>}
              </div>
              <p className="text-sm text-gray-600 whitespace-pre-line line-clamp-4">{post.description}</p>
              <div className="flex items-center gap-4 pt-1">
                <LikeButton p={post} onLike={onLike} />
                <span className="text-gray-500 text-sm">{post.commentsCount} comments</span>
                <Button size="small" className="!ml-auto" variant="contained" disabled={!inStock(post)} onClick={() => { toast.success(`"${post.title}" cart mein add ho gaya`); onClose(); }}>Add to cart</Button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[160px]">
              {!list && <div className="text-center"><CircularProgress size={24} /></div>}
              {list?.length === 0 && <p className="text-center text-gray-400 text-sm">Abhi koi comment nahi. Pehle aap likhein!</p>}
              {list?.map((c) => (
                <div key={c._id} className="flex gap-2">
                  <Avatar sx={{ width: 28, height: 28, fontSize: 14 }} className="!bg-purple-500">{c.user.username[0].toUpperCase()}</Avatar>
                  <div className="flex-1 bg-gray-100 rounded-2xl px-3 py-2">
                    <div className="flex items-center gap-2 text-xs">
                      {c.user._id ? <Link to={`/u/${c.user._id}`} onClick={onClose} className="font-bold text-gray-800 hover:underline">{c.user.username}</Link> : <b>{c.user.username}</b>}
                      <span className="text-gray-400">{timeAgo(c.createdAt)}{c.isEdited && " (edited)"}</span>
                      {(c.isMine || isAdmin) && <IconButton size="small" className="!ml-auto" onClick={() => del(c)}><DeleteOutlineIcon fontSize="small" /></IconButton>}
                    </div>
                    <p className="text-sm text-gray-700 break-words">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={send} className="p-3 border-t flex gap-2 items-center">
              <TextField size="small" fullWidth placeholder="Comment likhein..." value={text} onChange={(e) => setText(e.target.value)} inputProps={{ maxLength: 500 }} />
              <IconButton type="submit" color="primary" disabled={!text.trim()}><SendIcon /></IconButton>
            </form>
          </div>
        </div>
      )}
    </Dialog>
  );
}
