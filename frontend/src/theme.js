import { createTheme } from "@mui/material/styles";

export default createTheme({
  palette: { primary: { main: "#4f46e5" }, secondary: { main: "#9333ea" } },
  shape: { borderRadius: 12 },
  typography: { fontFamily: "Inter, system-ui, sans-serif", button: { textTransform: "none", fontWeight: 600 } },
  components: { MuiButton: { defaultProps: { disableElevation: true } } },
});
