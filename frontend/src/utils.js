import { useState } from "react";

export const msg = (e) => e.response?.data?.message || e.message || "Something went wrong";

// chota sa form hook: bind("name") ko TextField pe spread karein
export const useForm = (init) => {
  const [v, setV] = useState(init);
  const bind = (n) => ({
    name: n,
    value: v[n] ?? "",
    onChange: (e) => setV((s) => ({ ...s, [n]: e.target.value })),
    fullWidth: true,
    size: "small",
    margin: "dense",
  });
  return [v, bind, setV];
};

export const timeAgo = (d) => {
  const s = (Date.now() - new Date(d)) / 1000;
  if (s < 60) return "abhi";
  if (s < 3600) return `${Math.floor(s / 60)} min pehle`;
  if (s < 86400) return `${Math.floor(s / 3600)} ghante pehle`;
  return `${Math.floor(s / 86400)} din pehle`;
};
