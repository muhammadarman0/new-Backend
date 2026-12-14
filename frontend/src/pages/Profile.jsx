import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Avatar, Button, Chip, CircularProgress, Dialog, DialogContent, IconButton, Tab, Tabs, TextField } from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import CloseIcon from "@mui/icons-material/Close";
import api from "../api";
import { useAuth } from "../AuthContext";
import { useFeedback } from "../components/Feedback";
import FollowButton from "../components/FollowButton";
import PostCard, { useLike, bumpComments } from "../components/PostCard";
import PostDialog from "../components/PostDialog";
import { useForm, msg } from "../utils";

const Stat = ({ label, value, onClick }) => (
  <button onClick={onClick} disabled={!onClick} className="flex-1 min-w-[90px] bg-white rounded-2xl shadow p-3 text-center hover:shadow-md transition disabled:cursor-default">
    <div className="text-2xl font-extrabold text-indigo-700">{value}</div>
    <div className="text-xs text-gray-500">{label}</div>
  </button>
);

function UsersDialog({ uid, kind, onClose }) {
  const [users, setUsers] = useState(null);
  useEffect(() => {
    if (!kind) return;
    setUsers(null);
    api.get(`/api/follow/${uid}/${kind}`).then((r) => setUsers(r.data.data)).catch(() => setUsers([]));
  }, [kind, uid]);

  return (
    <Dialog open={!!kind} onClose={onClose} fullWidth maxWidth="xs" PaperProps={{ className: "!rounded-3xl" }}>
      <DialogContent>
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-bold capitalize">{kind}</h2>
          <IconButton onClick={onClose}><CloseIcon /></IconButton>
        </div>
        {!users ? <div className="text-center p-6"><CircularProgress /></div>
          : users.length === 0 ? <p className="text-center text-gray-400 p-6">Koi nahi</p>
          : users.map((u) => (
            <div key={u._id} className="flex items-center gap-3 py-2">
              <Avatar className="!bg-indigo-600">{u.username[0].toUpperCase()}</Avatar>
              <Link to={`/u/${u._id}`} onClick={onClose} className="flex-1 font-semibold text-gray-800 hover:underline">{u.username}</Link>
              {!u.isMe && <FollowButton userId={u._id} following={u.iFollow} onChange={(r) => setUsers((us) => us.map((x) => (x._id === u._id ? { ...x, iFollow: r.following } : x)))} />}
            </div>
          ))}
      </DialogContent>
    </Dialog>
  );
}

export default function Profile() {
  const { id } = useParams();
  const { user: me, loadUser, logout } = useAuth();
  const { toast, confirm } = useFeedback();
  const nav = useNavigate();
  const uid = id || me?._id;
  const isMe = String(uid) === String(me?._id);

  const [d, setD] = useState(null);
  const [posts, setPosts] = useState([]);
  const [tab, setTab] = useState(0);
  const [dlg, setDlg] = useState(null);
  const [selId, setSelId] = useState(null);
  const [v, bind, setV] = useForm({ username: "", age: "" });
  const like = useLike(setPosts);

  const load = () => api.get(`/api/profile/${uid}`).then((r) => { setD(r.data.data); setPosts(r.data.data.posts); }).catch((e) => toast.error(msg(e)));
  useEffect(() => { setD(null); setTab(0); if (uid) load(); }, [uid]);
  useEffect(() => { if (isMe && me) setV({ username: me.username || "", age: me.age || "" }); }, [me?._id]);

  const save = async (e) => {
    e.preventDefault();
    try {
      const body = { username: v.username };
      if (v.age) body.age = Number(v.age);
      await api.put("/api/users", body);
      await loadUser();
      load();
      toast.success("Profile update ho gayi");
    } catch (x) { toast.error(msg(x)); }
  };

  const del = async () => {
    if (!(await confirm({ title: "Account delete karein?", message: "Ye action wapis nahi ho sakta.", confirmText: "Delete", danger: true }))) return;
    try {
      await api.delete("/api/users");
      logout();
      toast.info("Account delete ho gaya");
      nav("/signup");
    } catch (x) { toast.error(msg(x)); }
  };

  if (!d) return <div className="p-20 text-center"><CircularProgress /></div>;

  const u = d.user;
  const tabs = [...(u.isAdmin ? ["Posts"] : []), ...(isMe ? ["Settings"] : [])];
  const cur = tabs[tab];
  const totalLikes = posts.reduce((a, p) => a + p.likesCount, 0);

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden mt-2">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 h-28" />
        <div className="px-6 pb-6 -mt-12">
          <div className="flex items-end justify-between gap-3 flex-wrap">
            <Avatar sx={{ width: 96, height: 96, fontSize: 40 }} className="!bg-white !text-indigo-600 border-4 border-white shadow-lg">
              {(u.username || "U")[0].toUpperCase()}
            </Avatar>
            {!isMe && <FollowButton size="medium" userId={u._id} following={d.isFollowing} onChange={(r) => setD((x) => ({ ...x, isFollowing: r.following, followersCount: r.followersCount }))} />}
          </div>
          <h1 className="text-2xl font-extrabold mt-2">{u.username}</h1>
          <div className="flex gap-2 mt-1 flex-wrap">
            <Chip size="small" color={u.isAdmin ? "secondary" : "primary"} label={u.role || "student"} />
            {isMe && <Chip size="small" variant="outlined" label="Ye aap hain" />}
          </div>
          <div className="flex gap-3 mt-5 flex-wrap">
            <Stat label="Followers" value={d.followersCount} onClick={() => setDlg("followers")} />
            <Stat label="Following" value={d.followingCount} onClick={() => setDlg("following")} />
            {u.isAdmin && <Stat label="Total Likes" value={totalLikes} />}
            {u.isAdmin && <Stat label="Posts" value={posts.length} />}
          </div>
        </div>
      </div>

      {tabs.length > 0 && (
        <>
          <Tabs value={Math.min(tab, tabs.length - 1)} onChange={(_, i) => setTab(i)} className="!mt-4 bg-white rounded-2xl shadow-sm">
            {tabs.map((t) => <Tab key={t} label={t} />)}
          </Tabs>

          {cur === "Posts" && (
            <div className="mt-4">
              {posts.length === 0 && <p className="text-center text-gray-400 py-16">Abhi koi post nahi</p>}
              <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((p) => <PostCard key={p._id} p={p} onOpen={(x) => setSelId(x._id)} onLike={like} />)}
              </div>
            </div>
          )}

          {cur === "Settings" && (
            <div className="max-w-md mt-4 bg-white rounded-3xl shadow p-6">
              <form onSubmit={save}>
                <TextField label="Username" required {...bind("username")} />
                <TextField label="Age" type="number" {...bind("age")} />
                <Button type="submit" variant="contained" startIcon={<SaveIcon />} className="!mt-3" fullWidth size="large">Save changes</Button>
              </form>
              <Button color="error" startIcon={<DeleteForeverIcon />} className="!mt-2" fullWidth onClick={del}>Delete account</Button>
            </div>
          )}
        </>
      )}

      <UsersDialog uid={uid} kind={dlg} onClose={() => { setDlg(null); load(); }} />
      <PostDialog post={posts.find((p) => p._id === selId)} onClose={() => setSelId(null)} onLike={like} onCommentsChange={bumpComments(setPosts)} />
    </div>
  );
}
