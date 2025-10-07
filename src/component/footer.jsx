import Grid from "@mui/material/Grid";
import { Typography, Box, List, ListItem, ListItemText } from "@mui/material";
import { FacebookOutlined, Twitter } from "@mui/icons-material";

const Footer = () => {
  return (
    <Box
      component="section"
      sx={{
        p: 2,
      }}
    >
      <Grid
        container
        sx={{
          height: {
            xs: "fit-content",
            // sm: "400px",
          },
          backgroundColor: "#066576",
          borderRadius: "12px",
        }}
      >
        <Grid size={{ xs: 6, sm: 3 }}>
          <Box sx={{ width: "100%", color: "white" }}>
            <nav>
              <List>
                <ListItem>
                  <Typography variant="h5" component="h5">
                    Our Company
                  </Typography>
                </ListItem>

                <ListItem component="">
                  <ListItemText primary="About Us" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Contact" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Privacy Policy" />
                </ListItem>
              </List>
            </nav>
          </Box>
        </Grid>
        <Grid size={{ xs: 6, sm: 3 }}>
          <Box sx={{ width: "100%", color: "white" }}>
            <nav>
              <List>
                <ListItem>
                  <Typography variant="h5" component="h5">
                    My Account
                  </Typography>
                </ListItem>

                <ListItem>
                  <ListItemText primary="Login" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Cart" />
                </ListItem>
              </List>
            </nav>
          </Box>
        </Grid>
        <Grid size={{ xs: 6, sm: 3 }}>
          <Box sx={{ width: "100%", color: "white" }}>
            <nav>
              <List>
                <ListItem>
                  <Typography variant="h5" component="h5">
                    Follow Us
                  </Typography>
                </ListItem>

                <ListItem>
                  <FacebookOutlined fontSize="medium" />
                  <Twitter fontSize="medium" />
                </ListItem>
              </List>
            </nav>
          </Box>
        </Grid>
        <Grid size={{ xs: 6, sm: 3 }}>
          <Box sx={{ width: "100%", color: "white" }}>
            <nav>
              <List>
                <ListItem>
                  <FacebookOutlined fontSize="large" />
                  <Twitter fontSize="large" />
                </ListItem>
              </List>
            </nav>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Footer;
