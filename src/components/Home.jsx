import React from "react";
import Navbar from "./Navbar";
import myVideo from "../assets/solitaire.mp4"
import img from '../assets/solitaire.png'
import { Box, Grid, Typography } from "@mui/material";

function Home() {
  return (
    <div className="home-container" style={{color:'rgba(255, 255, 255, 1)',paddingTop:'30px' , 
        position: "relative", fontFamily: "'Oswald', sans-serif",
}}>
    <Navbar/>

<div className="background-video">
      <video  autoPlay loop muted playsInline    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      
    }}>
        <source src={myVideo} type="video/mp4" />
      </video>
      </div>
 <Box
        sx={{
          textAlign: "center",
          px: { xs: 2, sm: 3 },
         
        }}
      >
        <Grid container justifyContent="center" sx={{py:25}}>
          <Grid item xs={12} sm={10} md={8} lg={6}>
                        
            <img
              src={img}
              alt="solitaire"
              style={{
                width: "100%",
          
                height: { xs: 20, sm: 30, md: 40 ,lg:200}
              }}
            />

            <Typography
              sx={{
                pt: 2,
                fontSize: { xs: "10px", sm: "13px", md: "16px" },
                letterSpacing: 2,
                color: "#fff",
              }}
            >
              ROOTED IN TRADITION. BUILT TO LEAVE A LEGACY
            </Typography>

            <Typography
              sx={{
                mt: 2,
                fontSize: { xs: "12px", sm: "14px", md: "16px",lg:"11px" },
                fontWeight: 500,
                color: "#fff",
                cursor: "pointer",
                border:2,
                borderRadius:10,
                padding:2
                ,
    display: "inline-block",textDecoration:"none"
              }}
              component="a"
              href="https://www.bugatti.com/en/solitaire/overview"
            >
              DISCOVER THE PROGRAMM SOLITAIRE
            </Typography>

          </Grid>
        </Grid>
      </Box>
    
    </div>
  );
}

export default Home;

    