import {
  Badge,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Container,
  Grid,
  IconButton,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import { fetchProducts } from "../features/products/productSlice";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import { addToCart } from "../features/cart/cartSlice";

const HomePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const { products, loading, error } = useSelector((state) => state.products);
  const { items } = useSelector((state) => state.cart);
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  const [page, setPage] = useState(1);
  const productsPerPage = 8;

  const handleLogout = (e) => {
    e.preventDefault();
    dispatch(logout());
  };

  useEffect(() => {
    if (!token) {
      navigate("/");
    }
  }, [token, navigate]);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const indexOfLast = page * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = products.slice(indexOfFirst, indexOfLast);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
        <Typography variant="h4">Products</Typography>

        <IconButton color="primary" onClick={() => navigate("/checkout")}>
          <Badge badgeContent={cartCount} color="error">
            <AddShoppingCartIcon />
          </Badge>
        </IconButton>

        <Button variant="contained" sx={{ ml: "auto" }} onClick={handleLogout}>
          Logout
        </Button>
      </Box>

      {/* Loading/Error */}
      {loading && <Typography>Loading...</Typography>}
      {error && <Typography color="error">{error}</Typography>}

      {/* Grid */}
      <Grid container spacing={3}>
        {currentProducts.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                borderRadius: 3,
                boxShadow: 3,
              }}
            >
              <CardMedia
                component="img"
                image={product.images[0]}
                alt={product.title}
                sx={{
                  height: 200,
                  objectFit: "contain",
                  p: 2,
                }}
              />

              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" gutterBottom>
                  {product.title}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    mb: 2,
                  }}
                >
                  {product.description}
                </Typography>

                <Typography variant="h6" color="primary">
                  ${product.price}
                </Typography>
              </CardContent>

              <Box sx={{ p: 2 }}>
                <Button
                  variant="contained"
                  fullWidth
                  startIcon={<AddShoppingCartIcon />}
                  onClick={() => dispatch(addToCart(product))}
                >
                  Add to Cart
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Pagination */}
      <Stack spacing={2} alignItems="center" sx={{ mt: 4 }}>
        <Pagination
          count={Math.ceil(products.length / productsPerPage)}
          page={page}
          onChange={(e, value) => setPage(value)}
          color="primary"
        />
      </Stack>
    </Container>
  );
};

export default HomePage;
