// src/layouts/ShopWrapper.js
import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/shop/Header';
import Footer from '../components/shop/Footer';
import ShopProductListPage from '../pages/shop/product/ShopProductListPage';

function ShopWrapper() {
  const location = useLocation(); 

  const isShopPage = location.pathname === '/' || location.pathname === '/shop';

  return (
    <div className="shop-layout-wrapper">
      <Header /> 
       <Outlet /> 
      <main style={{ minHeight: '80vh', maxWidth: '1400px', margin: 'auto' }}>
        {isShopPage && <ShopProductListPage />} 
       
      </main>
      <Footer />
    </div>
  );
}

export default ShopWrapper;
