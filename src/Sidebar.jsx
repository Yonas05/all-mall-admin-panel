import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Ordered from '@mui/icons-material/FiberDvr';
import Delivered from '@mui/icons-material/LocalShipping';
import Merchandise from '@mui/icons-material/Inventory';
import {
  AppBar,
  Toolbar,
  Typography,
  createTheme,
  Menu,
  MenuItem,
  InputBase,
  Box,
  IconButton,
  ThemeProvider
} from '@mui/material';
import {
  Search,
  AccountCircle
} from '@mui/icons-material';

// Import your logo image
import logo from './assets/Images/J-Mart-logo-300x126.png'; // Adjust path as needed

const theme = createTheme({
  typography: {
    fontFamily: "'Ubuntu', sans-serif",
    fontSize: 10,
  },
});

const focusActiveStyles = {
  outline: 'none',
  boxShadow: 'none',
  borderRadius: 0,
};

const Navbar = () => {
  const navigate = useNavigate(); // For navigation
  const [anchorEl, setAnchorEl] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Categories');

  const handleProfileMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleProfileMenuClose = () => setAnchorEl(null);
  const handleSearchChange = (event) => setSearchQuery(event.target.value);

  return (
    <ThemeProvider theme={theme}>
      <AppBar
        sx={{
          backgroundColor: "white",
          boxShadow: "none",
          borderBottom: "1px solid #1ed14b",
          width: "100%",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {/* Logo */}
          <Box component="img" src={logo} alt="JMART Logo" sx={{ height: 40, marginRight: 2 }} />

          {/* Brand Name */}
          <Typography variant="h6" sx={{ fontWeight: "bold", color: "black", textDecoration: "none" }}>
            JMART
          </Typography>

          {/* Search Box */}
          <Box sx={{
            display: "flex",
            alignItems: "center",
            backgroundColor: "white",
            borderRadius: 1,
            padding: "0 8px",
            border: "1px solid grey",
            width: "300px"
          }}>
            <Search sx={{ color: "gray" }} />
            <InputBase
              placeholder="Search products..."
              value={searchQuery}
              onChange={handleSearchChange}
              sx={{ marginLeft: 1 }}
            />
          </Box>

          {/* Ordered Button */}
          <IconButton
            sx={{
              color: "black",
              marginLeft: 2,
              '&:hover': {
                backgroundColor: 'transparent',
                boxShadow: 'none',
              },
              '&:focus': focusActiveStyles,
              '&:active': focusActiveStyles,
            }}
            onClick={() => navigate("/")}
          >
            <Ordered />
            <Typography variant="body2" sx={{ marginLeft: 2 }}>Ordered</Typography>
          </IconButton>

          {/* Delivered Button */}
          <IconButton
            sx={{
              color: "black",
              marginLeft: 2,
              '&:hover': {
                backgroundColor: 'transparent',
                boxShadow: 'none',
              },
              '&:focus': focusActiveStyles,
              '&:active': focusActiveStyles,
            }}
            onClick={() => navigate("/delivered")}
          >
            <Delivered />
            <Typography variant="body2" sx={{ marginLeft: 2 }}>Delivered</Typography>
          </IconButton>
                    <IconButton
            sx={{
              color: "black",
              marginLeft: 2,
              '&:hover': {
                backgroundColor: 'transparent',
                boxShadow: 'none',
              },
              '&:focus': focusActiveStyles,
              '&:active': focusActiveStyles,
            }}
            onClick={() => navigate("/instore")}
          >
            <Delivered />
            <Typography variant="body2" sx={{ marginLeft: 2 }}>In Store</Typography>
          </IconButton>

          {/* Create Inventory Button */}
          <IconButton
            sx={{
              color: "black",
              marginLeft: 2,
              '&:hover': {
                backgroundColor: 'transparent',
                boxShadow: 'none',
              },
              '&:focus': focusActiveStyles,
              '&:active': focusActiveStyles,
            }}
            onClick={() => navigate("/create-inventory")}
          >
            <Merchandise />
            <Typography variant="body2" sx={{ marginLeft: 2 }}>Create Inventory</Typography>
          </IconButton>

          {/* Profile Button */}
          <IconButton
            sx={{
              color: "black",
              marginLeft: 2,
              '&:hover': {
                backgroundColor: 'transparent',
                boxShadow: 'none',
              },
              '&:focus': focusActiveStyles,
              '&:active': focusActiveStyles,
            }}
            onClick={handleProfileMenuOpen}
          >
            <AccountCircle />
          </IconButton>

          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleProfileMenuClose}>
            <MenuItem onClick={handleProfileMenuClose}>Sign In</MenuItem>
            <MenuItem onClick={handleProfileMenuClose}>Register</MenuItem>
            <MenuItem onClick={handleProfileMenuClose}>Log Out</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>
    </ThemeProvider>
  );
};

export default Navbar;
