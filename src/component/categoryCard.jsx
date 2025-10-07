import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  CardActionArea,
  Box,
} from "@mui/material";
// import productImage from "../assets/bannerImage.png";

const CategoryCard = () => {
  return (
    <>
      <Box component="section" sx={{ m: 2 }}>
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
        <Card
          sx={{
            width: 310,
            height: 210,
            m: 1,
            p: 3.5,
            // background: "cover",
            borderRadius: 3,
            textAlign: "center",
            background: "cadetblue",
          }}
        >
          {/* <CardActionArea>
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
        </CardActionArea> */}
        </Card>
        <Card
          sx={{
            width: 310,
            height: 210,
            m: 1,
            p: 3.5,
            // background: "cover",
            borderRadius: 3,
            textAlign: "center",
            background: "cadetblue",
          }}
        ></Card>
        <Card
          sx={{
            width: 310,
            height: 210,
            m: 1,
            p: 3.5,
            // background: "cover",
            borderRadius: 3,
            textAlign: "center",
            background: "cadetblue",
          }}
        ></Card>

        <Card
          sx={{
            width: 310,
            height: 210,
            m: 1,
            p: 3.5,
            // background: "cover",
            borderRadius: 3,
            textAlign: "center",
            background: "cadetblue",
          }}
        ></Card>
      </Box>
    </>
  );
};

export default CategoryCard;
