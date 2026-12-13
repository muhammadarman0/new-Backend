import { createContext, useCallback, useContext, useRef, useState, forwardRef } from "react";
import { Alert, Button, Dialog, DialogActions, DialogContent, Slide, Snackbar, Zoom } from "@mui/material";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";

const Ctx = createContext();
export const useFeedback = () => useContext(Ctx);

const Pop = forwardRef((p, ref) => <Zoom ref={ref} {...p} />);
const SlideIn = (p) => <Slide {...p} direction="left" />;

// Use: const { toast, confirm } = useFeedback();
// toast.success("..."), toast.error("..."), await confirm({ title, message, confirmText, danger })
export default function FeedbackProvider({ children }) {
  const [t, setT] = useState({ open: false, s: "info", m: "", k: 0 });
  const [c, setC] = useState(null);
  const last = useRef({});
  const resolver = useRef();
  if (c) last.current = c;
  const o = last.current;

  const show = (s) => (m) => setT({ open: true, s, m, k: Date.now() });
  const toast = useRef({ success: show("success"), error: show("error"), info: show("info"), warning: show("warning") }).current;

  const confirm = useCallback((opts) => new Promise((res) => { resolver.current = res; setC(opts); }), []);
  const close = (v) => { resolver.current?.(v); setC(null); };

  return (
    <Ctx.Provider value={{ toast, confirm }}>
      {children}

      <Snackbar
        key={t.k} open={t.open} autoHideDuration={3500} TransitionComponent={SlideIn}
        anchorOrigin={{ vertical: "top", horizontal: "right" }} className="!top-20"
        onClose={(_, r) => r !== "clickaway" && setT((s) => ({ ...s, open: false }))}
      >
        <Alert variant="filled" severity={t.s} onClose={() => setT((s) => ({ ...s, open: false }))} className="!rounded-xl !shadow-xl !min-w-[260px]">
          {t.m}
        </Alert>
      </Snackbar>

      <Dialog open={!!c} onClose={() => close(false)} TransitionComponent={Pop} PaperProps={{ className: "!rounded-3xl !p-4 !max-w-sm" }}>
        <DialogContent className="text-center">
          <div className={`mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center ${o.danger ? "bg-red-100 text-red-600" : "bg-indigo-100 text-indigo-600"}`}>
            {o.danger ? <WarningAmberRoundedIcon fontSize="large" /> : <HelpOutlineRoundedIcon fontSize="large" />}
          </div>
          <h2 className="text-xl font-bold text-gray-800">{o.title}</h2>
          <p className="text-gray-500 mt-1">{o.message}</p>
        </DialogContent>
        <DialogActions className="!px-6 !pb-4 gap-2">
          <Button fullWidth variant="outlined" color="inherit" onClick={() => close(false)}>Cancel</Button>
          <Button fullWidth variant="contained" color={o.danger ? "error" : "primary"} onClick={() => close(true)}>{o.confirmText || "OK"}</Button>
        </DialogActions>
      </Dialog>
    </Ctx.Provider>
  );
}
