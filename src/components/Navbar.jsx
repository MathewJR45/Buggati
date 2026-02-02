import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { AiOutlineShopping } from "react-icons/ai";
import bugattiLogo from "../assets/bulogo.png"; 
import { useNavigate } from "react-router-dom";
import logo from '../assets/logo-text-white.png'

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="absolute"
        elevation={0}
        sx={{
          background: "transparent",
          boxShadow: "none",
          p:{sm:2,md:3,lg:4}
        }}
      >
        <Toolbar>

          <IconButton
            size="large"
            edge="start"
            color="inherit"
            sx={{ mr: 2 }}
          >
           
          </IconButton>
           <MenuIcon />
          <Button
            color="inherit"
            sx={{
              display: { xs: "none", md: "block" }
            }}
            className="nav-link"
          >
            Menu
          </Button>

          <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "center" }}>
            
            <Box
              component="img"
              src={logo}
              alt="Bugatti Logo"
              sx={{
          height:'30px',
          display:{xs:'none',sm:'block'}
                
              }}
            />
     
    
            <Box
              component="img"
              src={bugattiLogo}
              alt="Bugatti Logo"
              sx={{
                display: { xs: "block", md: "none" },
                height: "100px" 
              }}
            />
          </Box>

       
          <Button  
           className="nav-link"
            color="inherit"
            sx={{
              display: { xs: "none", md: "block" }
             
            }}
             onClick={() => navigate("/store")}
          >
            Store
        
          </Button>
          <AiOutlineShopping
           className="nav-link"
            size={25}
            style={{  cursor: "pointer" ,paddingBottom:6}}
             onClick={() => navigate("/store")}
         />
          
     
        </Toolbar>
      </AppBar>
    </Box>
  );
}
