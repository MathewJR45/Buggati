import React from 'react'
import { Box, Typography, Grid } from '@mui/material'
import { FaLinkedin } from "react-icons/fa";
import { FaYoutubeSquare } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
function Footer() {
    return (
        <Box sx={{  color: 'white', pt: 5, bgcolor: '#181818ff' ,  fontFamily: "'Oswald', sans-serif",}}>
            <Grid container  spacing={2} sx={{display: 'flex', justifyContent: "space-around",p:{xs:'5px'}}}>
            <Grid item xs={12} sm={6}  >
                <Typography sx={{ wordSpacing: 3, color: 'gray', pb: 1 }}>HYPER SPORTS CARS</Typography>

                <ul style={{ listStyle: 'none', fontSize:{xs:"6px",sm:"10px",lg:"14"} }}>
                    <li>  TOURBILLON</li>
                    <li>W16 MISTRAL</li>
                    <li>BOLIDE</li>
                    <li>CHIRON</li>
                    <li>LA VOITURE NOIRE</li>
                    <li>DIVO</li>
                    <li>CENTODIECI</li>
                </ul>

            </Grid>
            <Grid item xs={12} sm={6} >
                <Typography sx={{ wordSpacing: 3, color: 'gray', pb: 1 }}>LA MARQUE</Typography>
                <ul style={{ listStyle: 'none', fontSize: 14 }}>
                    <li>Discover BUGATTI</li>
                    <li>Careers</li>
                    <li>Newsroom</li>
                    <li>Classic Icons</li>
                    <li>Historic Models</li>
                    <li>Racing Legends</li>
                    <li>Les Patrons</li>
                    <li>La Maison Pur Sang</li>
                    <li>Sur Mesure</li>
                    <li>Dealer Finder</li>
                    <li>Contact</li>
                </ul>
            </Grid>
            <Grid item xs={12} sm={6} >
                <Typography sx={{ wordSpacing: 3, color: 'gray', pb: 1 }}>LIFESTYLE</Typography>
                <ul style={{ listStyle: 'none', fontSize: 14 }}>
                    <li>Art of Living</li>
                    <li>Apparel & Accessories</li>
                    <li>Watches & Jewellery</li>
                    <li>Collectibles & Model Cars</li>
                    <li>Store</li>
                </ul>
            </Grid>
            <Grid item xs={12} sm={6} >
                <Typography sx={{ wordSpacing: 3, color: 'gray', pb: 1 }}>CUSTOMER SERVICE</Typography>

                <ul style={{ listStyle: 'none', fontSize: 14 }}>

                    <li>Individual Service and Contact</li>
                    <li>Maintenance</li>
                    <li>Service Partner Network</li>
                    <li>Passeport Tranquillité</li>
                    <li>Warranty</li>
                    <li>Roadside Assistance</li>
                    <li>Genuine Parts</li>
                    <li>BUGATTI Accessories</li>
                </ul>
            </Grid>
            </Grid>
<Grid container >
    <Box sx={{mt:5,px:11,pb:8}}>
<Typography>© 2025 BUGATTI AUTOMOBILES S.A.S.</Typography>
<Box item xs={12} sm={6} sx={{ display: { xs: "none", sm: "block" } }}>
<ul style={{display:'flex',gap:'18px',listStyle:'none'}}>
  <li>Legal Notice</li>
  <li>Privacy Policy</li>
  <li>Cookie Policy</li>
  <li>Privacy Settings</li>
  <li>Compliance & Whistleblower</li>
  <li>Fuel Consumption</li>
</ul>
<ul style={{display:'flex',gap:'25px',listStyle:'none'}}>
  <li>Modern Slavery Statement</li>
  <li>Gender Equality Index</li>
</ul>
</Box>
<Box sx={{fontSize:25,display:'flex',gap:1,mt:5 }}>
    
<FaLinkedin  />
<FaSquareInstagram />
<FaSquareXTwitter />
<FaYoutubeSquare />
<FaFacebookSquare />
</Box>
</Box >
</Grid>
        </Box>
    )
}

export default Footer  