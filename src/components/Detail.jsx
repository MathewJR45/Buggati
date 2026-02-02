import React from 'react'
import { Box, capitalize, Grid, Typography } from "@mui/material";
import image1 from '../assets/d1.jpg';
import image2 from '../assets/d2.jpg';
import image3 from '../assets/d3.jpg';
import detimg from '../assets/deimg.png';
function ImageGrid() {

  const images = [
    { img: image3, text: 'DISCOVER BUGATTI', text1: 'LEARN MORE' },
    { img: image1, text: 'OUR HISTORY', text1: 'LEARN MORE' },
    { img: image2, text: 'CARRERS AT BUGATTI', text1: 'LEARN MORE' }
  ];

  return (
  
    <Box sx={{ bgcolor: 'black', color: 'white',  fontFamily: "'Oswald', sans-serif",p:6 ,pb:10  }}>
      <Typography variant="h3" sx={{ mb: 4 }}>
        LA MAISON BUGATTI
      </Typography>

      <Grid container spacing={4}>
        {images.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>

            <Box
              sx={{
                width: { xs: "100%", sm: "100%", md: 380 },
                height: { xs: 200, sm: 230, md: 220 },
                borderRadius: 2,
                overflow: "hidden",
                mx: "auto",
                transition: "0.4s",
                cursor: "pointer",
                "&:hover": { transform: "scale(1.03)" }
              }}
            >
              <Box
                component="img"
                src={item.img}
                alt={item.text}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover"
                }}
              />
            </Box>

            <Typography
              variant="h4"
              sx={{
                mt: 2,
               
              }}
            >
              {item.text}
            </Typography>
            
            <Typography
              variant="h6"
              sx={{
                mt: 2,
                fontSize:11
                ,textDecorationLine:'underline',
                letterSpacing:1,
                mx: "auto",
                transition: "0.2s",
                cursor: "pointer",
                  "&:hover": { transform: "scale(1.03)"}
              }}
            >
              {item.text1}
            </Typography>

          </Grid>
        ))}
      </Grid>
            <Box
                component="img"
                src={detimg}
                alt={detimg}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover"
                  ,mt:5
                }}
              />
    </Box>
  );
}

export default ImageGrid;
