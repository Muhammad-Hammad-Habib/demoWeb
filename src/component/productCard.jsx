import * as React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  CardActionArea,
} from "@mui/material";
import productImage from "../assets/bannerImage.png";

const ProductCard = () => {
  return (
    <>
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
            // width="500"
            // height="200"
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
            // width="500"
            // height="200"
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
            // width="500"
            // height="200"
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
            // width="500"
            // height="200"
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
    </>
  );
};

export default ProductCard;
