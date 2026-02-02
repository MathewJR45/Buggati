import { Box, Grid, Typography } from "@mui/material";
import img1 from "../assets/collection/bugatti-tourbillon-card.jpg";
import img2 from "../assets/collection/bugatti-w16mistral-card_v3.jpg";
import img3 from "../assets/collection/bugatti-bolide-card.jpg";
import img4 from "../assets/collection/bugatti-chiron-card-02.jpg";
import img5 from "../assets/collection/bugatti-divo-card.jpg";
import img6 from "../assets/collection/bugatti-centodieci-card.jpg";

import t1 from "../assets/titles/tourbillon.png";
import t2 from "../assets/titles/mistral.png";
import t3 from "../assets/titles/bolide.png";
import t4 from "../assets/titles/chiron.png";
import t5 from "../assets/titles/divo.png";
import t6 from "../assets/titles/centodieci.png";

function Collect() {
  const cars = [
    { img: img1, titleImg: t1, text: "TIMELESS ELEGANCE AND SPEED" },
    { img: img2, titleImg: t2, text: "INSPIRED BY A LEGENDARY WIND" },
    { img: img3, titleImg: t3, text: "LA PUR SANG DES AUTOMOBILES" },
    { img: img4, titleImg: t4, text: "FACETS OF PERFORMANCE" },
    { img: img5, titleImg: t5, text: "MODERN COACHBUILDING AT ITS BEST" },
    { img: img6, titleImg: t6, text: "REMINISCENCE OF AN ICON" },
  ];

  return (
    <Box sx={{ bgcolor: "black", p: 5 }}>
      <Typography variant="h3" sx={{ color: "white", pb: 10 }}>
        OUR HYPER SPORTS CARS
      </Typography>

      <Box
        sx={{
          
        
        }}
      >
        <Grid container spacing={4}>
          {cars.map((car, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Box
                sx={{
                  position: "relative",
                  borderRadius: 3,
                  overflow: "hidden", 
                  cursor: "pointer",
                  transition: "0.4s",
                  "&:hover": { transform: "scale(1.03)" },
                }}
              >
                <Box
                  component="img"
                  src={car.img}
                  alt="car"
                  sx={{ width: "100%", display: "block" }}
                />

              
                <Box
                  component="img"
                  src={car.titleImg}
                  alt="logo"
                  sx={{
                    position: "absolute",
                    top: { xs: 20, md: 40 },
                    left: { xs: 40, md: 40,lg:60 },
                    width: "70%",
                    filter: "drop-shadow(0 0 6px rgba(150,150,150,0.8))",
                  }}
                />

                <Typography
                  sx={{
                    position: "absolute",
                    top: { xs: 85, md: 120,lg:135 },
                    left: { xs: 25, md: 50,lg:150 },
                    color: "white",
                    fontSize: { xs: "10px", md: "12px" },
                    wordSpacing: 3,
                  }}
                >
                  {car.text}
                </Typography>

                <Typography
                  sx={{
                    position: "absolute",
                    bottom: 20,
                    left: { xs: 70, md: 50 ,lg:160},
                    color: "white",
                    fontSize: "11px",
                    letterSpacing: 2,
                    textDecoration: "underline",
                    cursor: "pointer",
                    transition: "0.4s",
                    "&:hover": { transform: "scale(1.03)" },
                  }}
                >
                  LEARN MORE
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

export default Collect;
