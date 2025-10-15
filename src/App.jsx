import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Sidebar';
import { ThemeProvider, Typography, createTheme} from '@mui/material';
import Footer from './Footer';
import Instore from './Component/Instore';
import CreateInventory from './Component/CreateInventrory';
// other imports...

const App = () => {
  const theme = createTheme({
    typography: {
      fontFamily: "'Ubuntu', sans-serif",
      fontSize: 10
    },
  });

  return (
    <><ThemeProvider theme={theme}>
      <Navbar /><Routes>
        <Route path='/footer' element={<Footer />} />
        <Route path='/create-Inventory' element={<CreateInventory />} />
        <Route path='/instore' element={<Instore />} />
        {/* <Route path='/orders' element={<Orders />} />
        <Route path='/delivered' element={<DeliveredOrders />} /> */}
      </Routes><Footer />
    </ThemeProvider>
    </>


  );
};

export default App;
