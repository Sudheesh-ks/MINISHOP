import {
  Typography,
  Card,
  CardContent,
  Button,
  Container,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../features/cart/cartSlice";

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state: any) => state.cart);

  const total = items.reduce(
    (sum: number, item: any) => sum + item.price * item.quantity,
    0,
  );

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Checkout
      </Typography>

      {items.map((item: any) => (
        <Card key={item.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{item.title}</Typography>
            <Typography>Price: ${item.price}</Typography>
            <Typography>Quantity: {item.quantity}</Typography>

            <Button
              color="error"
              onClick={() => dispatch(removeFromCart(item.id))}
            >
              Remove
            </Button>
          </CardContent>
        </Card>
      ))}

      <Typography variant="h5" sx={{ mt: 3 }}>
        Total: ${total.toFixed(2)}
      </Typography>

      <Button
        variant="contained"
        sx={{ mt: 2 }}
        onClick={() => dispatch(clearCart())}
      >
        Place Order
      </Button>
    </Container>
  );
};

export default CheckoutPage;
