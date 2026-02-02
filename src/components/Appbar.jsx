import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { AiOutlineShopping } from "react-icons/ai";


export default function ButtonAppBar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="relative" color='black'>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
            <Button color="inherit">Menu</Button>
          </IconButton>
          <Typography variant="h4" component="div" align="center" sx={{ flexGrow: 1 }}>
            BUGATTI
          </Typography>
          <Button color="inherit">Store</Button>
          <AiOutlineShopping/>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
