import { Box, Typography, Button } from "@mui/material";
import { useCart } from "../context/CartContext";
import { ImBin2 } from "react-icons/im";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
function Cart() {
  const navigate = useNavigate();
const [open, setOpen] = useState(false);

  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart
  } = useCart();

  useEffect(() => {
    if (!cartItems || cartItems.length === 0) {
      navigate("/store", { replace: true });
    }
  }, [cartItems, navigate])
  const handleBuy = () => {
    alert("✅ Order placed successfully!");
    clearCart();
    setOpen(true);
  };

  if (!cartItems || cartItems.length === 0) {
    return null;
    
  }

  return (
    <Box sx={{ bgcolor: "black", color: "white", padding: 5 }}>

      <Typography variant="h4">My Cart</Typography>
      <Box>

        {cartItems.map((item) => (
          <Box key={item.id} sx={{ mt: 3 }}>
            <Box
              component="img"
              src={item.src}
              sx={{
                width: 'auto',
                height: { lg: 280, md: 280, sm: 150, xs: 230 },
                borderRadius: 3,
                transition: "0.3s",
                "&:hover": { transform: "scale(1.05)" },
              }}
            />

            <Box sx={{ display: "flex", mt: 1, mx: 2, gap: 7 }}>
              <Typography sx={{ fontSize: { lg: '18px', md: '18px', sm: '14px', xs: '14px' } }}>{item.text}</Typography>
              <Typography sx={{ fontSize: { lg: '18px', md: '18px', sm: '14px', xs: '14px' } }}>{item.price}</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", mt: 1, mx: 4 }}>
              <Box onClick={() => removeFromCart(item.id)}>
                <ImBin2 />

              </Box>
              <Box sx={{ display: "flex", alignItems: "center", mx: 8 }}>
                <Button variant="text" color="white" onClick={() => decreaseQty(item.id)} sx={{ height: 40 }}>
                  -
                </Button>

                <Typography>{item.quantity}</Typography>

                <Button variant="text" color="white" onClick={() => increaseQty(item.id)} sx={{ height: 40 }}>
                  +
                </Button>
              </Box>
            </Box>

          </Box>
        ))}
      </Box>
      <Box sx={{mx:8,mt:1}}>
        <button className="button" onClick={handleBuy} >
          Buy It Now
        </button>
      </Box>
    </Box>
  );
}

export default Cart;
