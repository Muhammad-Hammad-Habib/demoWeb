import * as React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  CardActionArea,
  Box,
} from "@mui/material";
import productImage from "../assets/bannerImage.png";

const ProductCard = () => {
  return (
    <>
      <Box component="section" sx={{ m: 2 }}>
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
        <Card
          sx={{
            maxWidth: 310,
            height: 310,
            m: 1,
            p: 3.5,
            borderRadius: 3,
            textAlign: "center",
          }}
        >
          <CardActionArea>
            <CardMedia component="img" image={productImage} />
            <CardContent>
              <Typography gutterBottom variant="h5" component="h5">
                Product Title
              </Typography>
              <Typography gutterBottom variant="h5" component="h5">
                $0.00
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>

        {/* // */}

        <Card
          sx={{
            maxWidth: 310,
            height: 310,
            m: 1,
            p: 3.5,
            // background: "cover",
            borderRadius: 3,
            textAlign: "center",
          }}
        >
          <CardActionArea>
            <CardMedia
              component="img"
              image={productImage}
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="h5">
                Product Title
              </Typography>
              <Typography gutterBottom variant="h5" component="h5">
                $0.00
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>

        {/* // */}

        <Card
          sx={{
            maxWidth: 310,
            height: 310,
            m: 1,
            p: 3.5,
            // background: "cover",
            borderRadius: 3,
            textAlign: "center",
          }}
        >
          <CardActionArea>
            <CardMedia
              component="img"
              image={productImage}
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="h5">
                Product Title
              </Typography>
              <Typography gutterBottom variant="h5" component="h5">
                $0.00
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>

        {/* // */}

        <Card
          sx={{
            maxWidth: 310,
            height: 310,
            m: 1,
            p: 3.5,
            // background: "cover",
            borderRadius: 3,
            textAlign: "center",
          }}
        >
          <CardActionArea>
            <CardMedia
              component="img"
              image={productImage}
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="h5">
                Product Title
              </Typography>
              <Typography gutterBottom variant="h5" component="h5">
                $0.00
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      </Box>

      {/* // */}
    </>
  );
};

export default ProductCard;
