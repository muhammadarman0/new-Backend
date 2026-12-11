import { Paper, Avatar, Alert } from "@mui/material";

export default function AuthCard({ title, icon, err, ok, children }) {
  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4">
      <Paper elevation={3} className="w-full max-w-md !p-8">
        <div className="text-center mb-4">
          <Avatar className="!mx-auto !bg-indigo-600">{icon}</Avatar>
          <h1 className="text-2xl font-bold mt-2">{title}</h1>
        </div>
        {err && <Alert severity="error" className="!mb-2">{err}</Alert>}
        {ok && <Alert severity="success" className="!mb-2">{ok}</Alert>}
        {children}
      </Paper>
    </div>
  );
}
