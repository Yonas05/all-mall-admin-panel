import React from "react";
import { Box, Typography, Grid, IconButton } from "@mui/material";
import { Facebook, Twitter, Instagram, YouTube } from "@mui/icons-material";
import logo from "./assets/Images/J-Mart-logo-300x126.png"; // Import your logo

const Footer = () => {
    return (
        <Box
            component="footer"
            sx={{
                position: 'relative', // or 'fixed' if you want it stuck to the screen bottom
                bottom: 0,
                left: 0,
                width: "100vw", // Use viewport width to span the screen
                backgroundColor: "#f8f8f8",
                padding: "20px",
                borderTop: "1px solid #1ed14b",
                fontFamily: "'Ubuntu', sans-serif",
                textAlign: "center",
                fontSize: 10,
                marginTop:'15%',
                zIndex: 999,
            }}
        >
           <Grid container spacing={3} justifyContent="center">
    {/* Logo Section */}
    <Grid item xs={12} sm={4}>
        <Box textAlign="center">
            <Box
                component="img"
                src={logo}
                alt="JMART Logo"
                sx={{ height: 50, marginBottom: "10px" }}
            />
            <Typography variant="body1" sx={{ fontSize: 10, fontWeight: 'bold' }}>
                Your Trusted Shopping Destination
            </Typography>
        </Box>
    </Grid>

    {/* Links Section */}
    <Grid item xs={12} sm={4}>
        <Box textAlign="center">
            <Typography variant="h6" sx={{ fontSize: 10, fontWeight: 'bold' }}>
                Quick Links
            </Typography>
            <Typography sx={{ fontSize: 10}} variant="body2">About Us</Typography>
            <Typography sx={{ fontSize: 10}} variant="body2">Contact</Typography>
            <Typography sx={{ fontSize: 10}} variant="body2">Terms & Conditions</Typography>
            <Typography sx={{ fontSize: 10}} variant="body2">Privacy Policy</Typography>
        </Box>
    </Grid>

    {/* Social Media Icons */}
    <Grid item xs={12} sm={4}>
        <Box textAlign="center">
            <Typography sx={{ fontSize: 10, fontWeight: 'bold' }}>
                Follow Us
            </Typography>
            <Box>
                <IconButton  sx={{ fontSize: 10}}color="primary"><Facebook /></IconButton>
                <IconButton color="primary"><Twitter /></IconButton>
                <IconButton color="primary"><Instagram /></IconButton>
                <IconButton color="primary"><YouTube /></IconButton>
            </Box>
        </Box>
    </Grid>
</Grid>


            {/* Copyright */}
            <Typography
                variant="body2"
                fontWeight="bold" 
                sx={{ marginTop: "10px",fontSize:10 }}
            >
                © {new Date().getFullYear()} <span style={{ color: "#1ed14b" }}>JMART</span>. All Rights Reserved.
            </Typography>
        </Box>
    );
};

export default Footer;
