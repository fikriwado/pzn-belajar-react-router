import './main.css';
import { BrowserRouter, Route, Routes } from 'react-router';
import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import About from './pages/About.jsx';
import Customer from './pages/Customer.jsx';
import Data from './pages/Data.jsx';
import Home from './pages/Home.jsx';
import Product from './pages/Product.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Seller from './pages/Seller.jsx';
import AppLayout from './layouts/AppLayout.jsx';
import Image from './pages/Image.jsx';
import NotFound from './pages/NotFound.jsx';
import ProductSearch from './pages/ProductSearch.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/images/*' element={<Image />} />
        <Route path='/data' element={<AppLayout />}>
          <Route index element={<Data />} />
          <Route path='products' element={<Product />} />
          <Route path='products/search' element={<ProductSearch />} />
          <Route path='products/:id' element={<ProductDetail />} />
          <Route path='customers' element={<Customer />} />
          <Route path='sellers' element={<Seller />} />
        </Route>
        <Route path='/*' element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
