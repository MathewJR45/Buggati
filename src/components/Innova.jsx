import React from 'react'
import { Box, Grid, Typography } from "@mui/material";
import img from '../assets/badge.jpg'

function Innova() {
  return (
    <Box sx={{ bgcolor: 'black', color: 'white', pt: 5, px: 5, pb: 15  ,fontFamily: "'Oswald', sans-serif", }}>
      <Typography variant='h2' >BUGATTI Sur Mesure
      </Typography>
      <Typography variant='h6' sx={{ pt: 1 }}>The pinnacle of automotive engineering and ultra-luxury lifestyle.</Typography>

      <Box sx={{ border: '1px solid black', borderRadius: '10px', mt: 5, overflow: "hidden" }}>
        <Grid container spacing={2} sx={{ bgcolor: '#181818ff' }}>
          <Grid item xs={12} sm={6}  >
            <Box>
              <img
                src={img}

              />
            </Box >
          </Grid>

          <Grid item xs={12} sm={6} sx={{ px: { xs: 2, lg: 10 }, pt: 6 }}>
            <Box>
              <Typography variant='h3' sx={{
                textTransform: "uppercase", fontSize: { xs: "32px", sm: "46px", lg: "60px" },


              }} >
                Heritage,<br /> Craftsmanship<br /> and Innovation
              </Typography>
              <Typography sx={{ fontSize: { xs: "15px" } }}>
                At BUGATTI, we translate our customers’<br /> visions to create unique pieces of personalized <br />automotive art.
              </Typography>
              <Box
                sx={{
                  height: 200,
                  display: "flex",
                  alignItems: "flex-end",
                  textDecoration: 'underline'

                }}
              >
                <Typography sx={{

                  textDecorationLine: 'underline',
                  letterSpacing: 1,

                  transition: "0.4s",
                  cursor: "pointer",
                  "&:hover": { transform: "scale(1.02)" }
                }}>Learn More About Sur Measur</Typography>
              </Box>

            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  )
}

export default Innova