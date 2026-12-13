import { Link, useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Button, IconButton, Tooltip } from "@mui/material";
import StorefrontIcon from "@mui/icons-material/Storefront";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import { useAuth } from "../AuthContext";
import { useFeedback } from "./Feedback";

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const nav = useNavigate();
  const { confirm, toast } = useFeedback();
  const loggedIn = !!localStorage.getItem("token");

  return (
    <AppBar position="sticky" className="!bg-gradient-to-r !from-indigo-700 !to-purple-700">
      <Toolbar className="flex gap-2">
        <Link to="/" className="flex items-center gap-2 text-white font-bold text-lg mr-auto no-underline">
          <StorefrontIcon /> My Store
        </Link>
        {loggedIn ? (
          <>
            {isAdmin && (
              <Button color="inherit" component={Link} to="/admin" startIcon={<AdminPanelSettingsIcon />}>
                Admin
              </Button>
            )}
            <Button color="inherit" component={Link} to="/profile" startIcon={<PersonIcon />}>
              <span className="hidden sm:inline">{user?.username || "Profile"}</span>
            </Button>
            <Tooltip title="Logout">
              <IconButton color="inherit" onClick={async () => { if (await confirm({ title: "Logout karein?", message: "Kya aap logout karna chahte hain?", confirmText: "Logout" })) { logout(); toast.info("Logout ho gaye"); nav("/login"); } }}>
                <LogoutIcon />
              </IconButton>
            </Tooltip>
          </>
        ) : (
          <Button color="inherit" component={Link} to="/login" startIcon={<LoginIcon />}>Login</Button>
        )}
      </Toolbar>
    </AppBar>
  );
}
