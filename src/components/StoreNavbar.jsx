import React from "react";
import AppBar from "@mui/material/AppBar";
import { Toolbar, Box, Typography, IconButton, Button } from "@mui/material";
import { AiOutlineCar, AiOutlineShoppingCart } from "react-icons/ai";
import { GiClothes } from "react-icons/gi";
import { MdElectricalServices, MdLogin, MdContacts } from "react-icons/md";
import bugattiLogo from "../assets/bulogo.png";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom"
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import Badge from "@mui/material/Badge";
import { useEffect, useState } from "react";
export default function StoreNavbar() {
    const navigate = useNavigate();
      const { cartItems = [] } = useCart();
        const [animate, setAnimate] = useState(false);
        const totalCount = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );
    useEffect(() => {
    if (totalCount > 0) {
      setAnimate(true);
      const timer = setTimeout(() => setAnimate(false), 300);
      return () => clearTimeout(timer);
    }
  }, [totalCount]);
    return (
        <AppBar
            position="sticky"
            sx={{
                bgcolor: "black",
                py: 1.5,
                px: { xs: 2, md: 5 },

            }}
        >
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>


                <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Link to="/" style={{ textDecoration: "none" }}>
                        <Box
                            component="img"
                            src={bugattiLogo}
                            alt="Bugatti Logo"
                            sx={{ height: { xs: 50, md: 70 }, cursor: "pointer" }}
                        />
                    </Link>

                </Box>


                <Box
                    sx={{
                        display: { xs: 'none', sm: 'flex' },
                        gap: { xs: 3, md: 6 },
                        alignItems: "center",
                        flexWrap: "wrap",

                    }}
                >
                    <Link sx={{ textAlign: "center", cursor: "pointer" }}>
                        <Typography className="nav-link" component={Link} variant="subtitle2" sx={{ color: "white", textDecoration: 'none', fontSize: { xs: "12px", sm: "14px", md: "16px", lg: "16px", } }}>
                            All Products
                        </Typography>
                    </Link>
                    <Link sx={{ textAlign: "center", cursor: "pointer" }}>
                        <Typography variant="subtitle2" sx={{ color: "white", textDecoration: 'none', fontSize: { xs: "12px", sm: "14px", md: "16px", lg: "16px", }, }} component={Link} to="/store?category=clothing" className="nav-link">
                            Clothing
                        </Typography>
                    </Link>

                    <Link sx={{ textAlign: "center", cursor: "pointer" }}>

                        <Typography variant="subtitle2" sx={{ color: "white", textDecoration: 'none', fontSize: { xs: "12px", sm: "14px", md: "16px", lg: "16px", } }} component={Link} to="/store?category=model" className="nav-link">
                            Model Cars
                        </Typography>
                    </Link>

                    <Link sx={{ textAlign: "center", cursor: "pointer" }}>
                        <Typography variant="subtitle2" sx={{ color: "white", textDecoration: 'none', fontSize: { xs: "12px", sm: "14px", md: "16px", lg: "16px", } }} component={Link} className="nav-link" to="/store?category=accessories">
                            Accessories
                        </Typography>
                    </Link>
                </Box>


                <Button className="nav-link"
                    color="inherit"
                    sx={{ display: "flex", alignItems: "center", gap: 2, fontSize: 25, textDecoration: "none" }} onClick={() => navigate("/cart")}>
                    <Badge badgeContent={totalCount}
        color="error"
        className={animate ? "cart-badge" : ""}>
                        <FiShoppingCart />
                    </Badge>

                </Button>

            </Toolbar>
        </AppBar>
    );
}
