import { Box, Container, CssBaseline, Typography } from "@mui/material";
import "./App.css";
import Navbar from "./component/navbar";
import SliderProduct from "./component/sliderProduct";
import ProductCard from "./component/productCard";
import CategoryCard from "./component/categoryCard";
import Footer from "./component/footer";

function App() {
  return (
    <>
      <CssBaseline />
      <Container maxWidth={false} disableGutters sx={{ height: "100vh" }}>
        <Box component="section" sx={{ m: 2 }}>
          <Navbar />
        </Box>
        <Box component="section"  sx={{ m: 2 }}>
          <SliderProduct />
        </Box>
        <Box component="section"  sx={{ m: 2 }}>
          <Typography variant="h4" component="h4" sx={{ color: "white" }}>
            Featured Products
          </Typography>
        </Box>
        <Box
          component="section"
          
          sx={{
            m: 2,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <ProductCard />
        </Box>
        <Box component="section"  sx={{ m: 2 }}>
          <Typography variant="h4" component="h4" sx={{ color: "white" }}>
            Category
          </Typography>
        </Box>
        <Box
          component="section"
          
          sx={{
            m: 2,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <CategoryCard />
        </Box>
        <Box
          component="section"
          
          sx={{
            p: 2,
            // display: "flex",
            // flexWrap: "wrap",
            // justifyContent: "center",
          }}
        >
          <Footer />
        </Box>
      </Container>
    </>
  );
}

export default App;
