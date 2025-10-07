import { Box, Container, CssBaseline, Typography } from "@mui/material";
import "./App.css";
import Navbar from "./component/navbar";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <CssBaseline />
      <Container maxWidth={false} disableGutters sx={{ height: "100vh" }}>
        <Box component="section" sx={{ m: 2 }}>
          <Navbar />
        </Box>
        <Outlet />
      </Container>
    </>
  );
}

export default Layout;
