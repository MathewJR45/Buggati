import { Box, Grid, Typography } from '@mui/material'
import React from 'react'
import video from '../assets/record.mp4'
function Record() {
  return (
    <Box className='Record' sx={{
      position: "relative",
      width: "100%",
      height: "auto",
      color: 'white'
    }} >
      <Box sx={{ padding: { xs: 2, sm: 4, md: 4, lg: 8 }, objectFit: "cover", backgroundColor: 'black' }}>

        <video className='recvid'
          src={video}
          autoPlay
          loop
          muted
          style={{
            width: "100%",
            height: "80vh",
            objectFit: "cover",
            borderRadius: "12px",
          }}
        ></video>

        <Grid className='rec-content' container sx={{ display: 'flex', gap: { xs: 1, sm: 3, md: 5, lg: 15 }, paddingLeft: { xs: 1, sm: 3, md: 5, lg: 6 } }}  >
          <Grid item xs={6} sm={10} md={8} lg={6} > <Typography
            sx={{
              fontSize: {
                xs: "18px",
                sm: "22px",
                md: "28px",
                lg: "48px",
              }, letterSpacing: '4px'
            }}>A RECORD-BREAKING <br /> FORCE OF NATURE </Typography></Grid>

          <Grid item xs={12} sm={10} md={8} lg={3}> <Typography sx={{
            fontSize: {
              xs: "10px",
              sm: "12px",
              md: "18px",
              lg: "17px",
            },
          }}>   Setting a new benchmark at <br />453.91 km/h.  A triumph of <br />passion, precision, and <br />performance.</Typography></Grid>
          <Grid item xs={12} sm={10} md={8} lg={3}> <Typography sx={{
            fontSize: {
              xs: "10px",
              sm: "12px",
              md: "18px",
              lg: "15px",
            }, textDecoration: 'underline',color:'white'
          }} href="https://www.youtube.com/watch?v=R-1YNV3XcE0"   component="a"> Watch  the <br />Record.</Typography>
          </Grid>
        </Grid>
      </Box>
    </Box>

  )
}

export default Record