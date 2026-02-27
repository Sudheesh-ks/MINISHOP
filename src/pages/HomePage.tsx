import { Box, Button, Typography } from "@mui/material";
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";

const HomePage = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { token } = useSelector((state) => state.auth);

    const handleLogout = (e) => {
      e.preventDefault();
      dispatch(logout());
    }

    useEffect(() => {
        if(!token){
            navigate('/');
        }
    },[token,navigate])
  return (
      <Box sx={{ display: "flex" }}>
        <Typography variant="h3" align="center" sx={{ color: "green" }}>Welcome Home</Typography>
        <Button
            type='submit' 
            variant="contained" 
            sx={{ ml: "auto" }}
            onClick={handleLogout}
        >
          Logout
        </Button>
      </Box>
  )
}

export default HomePage
