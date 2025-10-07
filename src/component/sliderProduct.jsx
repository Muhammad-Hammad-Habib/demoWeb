import bannerImage from "../assets/bannerImage.png";

import Grid from "@mui/material/Grid";
import { Typography, Box, Button } from "@mui/material";

const SliderProduct = () => {
  return (
    <Box component="section" sx={{ m: 2 }}>
      <Grid
        container
        sx={{
          height: {
            sm: "fit-content",
            md: "400px",
          },
          backgroundColor: "#FBB03B",
          borderRadius: "12px",
        }}
      >
        <Grid
          size={{ xs: 12, sm: 12, md: 6 }}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            component="img"
            src={bannerImage}
            p={2}
            sx={{
              display: "block",
              width: {
                xs: "350px",
                sm: "350px",
                md: "450px",
              },
            }}
          />
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 6 }}
          sx={{ display: "flex", height: "inherit", alignItems: "center" }}
        >
          <Grid
            container
            spacing={2}
            pl={1}
            sx={{ color: "#002f58", paddingBottom: "10px" }}
          >
            <Grid size={12}>
              <Typography variant="h2" component="h2">
                Product Title
              </Typography>
            </Grid>
            <Grid size={12}>
              <Typography variant="p" component="p">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ex,
                animi adipisci ratione voluptatum facilis totam?
              </Typography>
            </Grid>
            <Grid size={12}>
              <Button
                variant="string"
                sx={{
                  backgroundColor: "#002f58",
                  borderRadius: "6px",
                  color: "#FFFFFF",
                  textTransform: "none",
                }}
              >
                Shop Now
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SliderProduct;
