import { BrowserRouter, Route, Routes } from 'react-router';
import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import About from './pages/About.jsx';
import Customer from './pages/Customer.jsx';
import Data from './pages/Data.jsx';
import Home from './pages/Home.jsx';
import Product from './pages/Product.jsx';
import Seller from './pages/Seller.jsx';
import AppLayout from './layouts/AppLayout.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/data' element={<AppLayout />}>
          <Route index element={<Data />} />
          <Route path='products' element={<Product />} />
          <Route path='customers' element={<Customer />} />
          <Route path='sellers' element={<Seller />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
