import React, { useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { Snackbar, Alert } from "@mui/material";
import { Link, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

// Images
import img1 from "../assets/store/access1.jpg";
import img2 from "../assets/store/access2.jpg";
import img3 from "../assets/store/access3.jpg";
import img4 from "../assets/store/access4.jpg";
import img5 from "../assets/store/car1.jpg";
import img6 from "../assets/store/car2.jpg";
import img7 from "../assets/store/car3.jpg";
import img8 from "../assets/store/car4.jpg";
import img9 from "../assets/store/shirt1.jpg";
import img10 from "../assets/store/shirt2.jpg";
import img11 from "../assets/store/shirt3.jpg";
import img12 from "../assets/store/shirt4.jpg";

// Icons
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { BsBoxSeam } from "react-icons/bs";
import { RiSecurePaymentLine } from "react-icons/ri";

function Store() {
    const [searchParams] = useSearchParams();
    const selectedCategory = searchParams.get("category") || "all";

    const { addToCart } = useCart();
    const [open, setOpen] = useState(false);

    const products = [
        { id: 11, src: img11, category: "clothing", text: "Bugatti Hoodie", price: "Rs.1299" },
        { id: 1, src: img1, category: "accessories", text: "Bugatti Pen", price: "Rs.199" },
        { id: 5, src: img5, category: "model", text: "Bugatti Mistral", price: "Rs.599" },
        { id: 2, src: img2, category: "accessories", text: "Bugatti Bag", price: "Rs.399" },
        { id: 3, src: img3, category: "accessories", text: "Bugatti Cap", price: "Rs.299" },
        { id: 6, src: img6, category: "model", text: "Bugatti Bolide", price: "Rs.399" },
        { id: 9, src: img9, category: "clothing", text: "Bugatti T-Shirt", price: "Rs.999" },
        { id: 12, src: img12, category: "clothing", text: "Bugatti Sweater White", price: "Rs.1399" },
        { id: 8, src: img8, category: "model", text: "Bugatti Chiron", price: "Rs.499" },
        { id: 4, src: img4, category: "accessories", text: "Bugatti Bag", price: "Rs.499" },
        { id: 7, src: img7, category: "model", text: "Bugatti Bolide Yellow", price: "Rs.699" },
        { id: 10, src: img10, category: "clothing", text: "Bugatti Sweater Black", price: "Rs.1299" },
    ];

    const filteredProducts =
        selectedCategory === "all"
            ? products
            : products.filter((item) => item.category === selectedCategory);

    const handleAddToCart = (product) => {
        addToCart(product);
        setOpen(true);
    };

    return (
        <Box sx={{ bgcolor: "black", color: "white" }}>
        
            <Box sx={{ p: 5 }}>
                <Typography sx={{ fontSize: { xs: 25, sm: 40, lg: 70 } }}>
                    PRODUCTS
                </Typography>
                <Typography sx={{ fontSize: { xs: 12, sm: 14, lg: 16 } }}>
                    Welcome to the Bugatti Store, your ultimate destination for luxury.
                </Typography>
            </Box>

            <Grid container spacing={2} justifyContent="center" sx={{ pb: 6 }}>
                {filteredProducts.map((item) => (
                    <Grid item xs={6} sm={6} md={3} key={item.id}>
                        <Box
                            component="img"
                            src={item.src}
                            sx={{
                                width: "100%",
                                height: 280,
                                borderRadius: 3,
                                transition: "0.3s",
                                "&:hover": { transform: "scale(1.05)" },
                            }}
                        />

                        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
                            <Typography>{item.text}</Typography>
                            <Typography>{item.price}</Typography>
                        </Box>

                        <Box sx={{ mt: 2, textAlign: "center" }}>
                                    <button className="button"  onClick={() => handleAddToCart(item)}>
                                    Add To Cart
                                </button>
                        </Box>
                    </Grid>
                ))}
            </Grid>

            <Snackbar
                open={open}
                autoHideDuration={3000}
                onClose={() => setOpen(false)}
                anchorOrigin={{ vertical: "top", horizontal: "center" }}
            >
                <Alert
                    variant="filled"
                    sx={{
                        bgcolor: "white",
                        color: "black",
                        fontSize: 16,
                        px: 4,
                        py: 2,
                        borderRadius: 2,
                        boxShadow: 3,
                    }}
                >
                    Product added to cart 🛒
                </Alert>
            </Snackbar>

            <Grid container spacing={3} sx={{ p: 5, borderTop: "1px solid gray" ,justifyContent:'space-around' }}>
                <Grid item xs={12} md={4}>
                    <Typography fontSize={20}>Customer Service <TfiHeadphoneAlt /></Typography>
                    <Typography fontSize={12}>Reach out to our team anytime  if you need any help</Typography>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Typography fontSize={20} >Fast & Free Shipping <BsBoxSeam /></Typography>
                    <Typography fontSize={12}>Free shipping on orders above Rs.499 in india  </Typography>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Typography fontSize={20}>Secure Payment <RiSecurePaymentLine /></Typography>
                    <Typography fontSize={12}>Your payment information is processed securely</Typography>
                </Grid>
            </Grid>
        </Box>
    );
}

export default Store;
