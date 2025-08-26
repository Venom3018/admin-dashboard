import { Drawer, List, ListItemButton, ListItemText, Toolbar } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const drawerWidth = 220;

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { text: "Dashboard", path: "/" },
    { text: "Users", path: "/users" },
    { text: "Settings", path: "/settings" },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
          background: "linear-gradient(180deg, #FFA726, #FFB74D)", // gradient background
          color: "#fff",
        },
      }}
    >
      <Toolbar />
      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
            sx={{
              color: "#fff", // default text color white
              "&.Mui-selected": {
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                fontWeight: "bold",
              },
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.15)",
              },
            }}
          >
            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}
