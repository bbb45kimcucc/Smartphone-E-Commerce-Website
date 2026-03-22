// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import AdminWrapper from './layouts/AdminWrapper'; // Sẽ cần chỉnh sửa để nhận biết trạng thái đăng nhập
import ShopWrapper from './layouts/ShopWrapper';
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './components/Auth/AuthContext';

import HomePage from './pages/shop/HomePage';
import ShopProductDetailPage from './pages/shop/product/ShopProductDetailPage';

import ProductListPage from './pages/admin/Product/ProductListPage';
import CategoryListPage from './pages/admin/Category/CategoryListPage';
import OrderListPage from './pages/admin/Order/OrderListPage';
import UserListPage from './pages/admin/User/UserListPage';
import BrandListPage from './pages/admin/Brand/BrandListPage';
import Home from './pages/admin/Home';
import CreateProductPage from './pages/admin/Product/CreateProductPage';
import EditProductPage from './pages/admin/Product/EditProductPage';
import CreateCategoryPage from './pages/admin/Category/CreateCategoryPage';
import EditCategoryPage from './pages/admin/Category/EditCategoryPage';

import LoginPage from './pages/Auth/LoginPage'; // <<< Import trang đăng nhập mới
import ProtectedRoute from './components/Auth/ProtectedRoute'; // <<< Import ProtectedRoute
import CreateUserPage from './pages/admin/User/CreateUserPage';
import CartList from './pages/shop/cart/CartList';
import ProductDetailPage from './pages/admin/Product/ProductDetailPage';
import ProductVariantList from './pages/admin/Product/ProductVariantList';
import Login from './pages/shop/user/login';
import Register from './pages/shop/user/register';
import TrashListPage from './pages/admin/Product/TrashProductPage';
import TrashProductPage from './pages/admin/Product/TrashProductPage';
import Profile from './pages/shop/user/profile';
import CheckoutPage from './pages/shop/order/CheckoutPage';
import OrderSuccessPage from './pages/shop/order/OrderSuccessPage';
import OrderFailPage from './pages/shop/order/OrderFailPage';
import OrderDetailPage from './pages/shop/order/OrderDetailPage';
import OrdersPage from './pages/shop/order/OrderPage';
import ShopPage from './pages/shop/ShopPage';
import SearchPage from './pages/shop/product/SearchPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <CartProvider>
          <Routes>

            <Route element={<ShopWrapper />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/giohang" element={<CartList />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/shop/:id" element={<ShopProductDetailPage />} />

              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/orders/:id" element={<OrderDetailPage />} />
              <Route path="/shop/detail/:id" element={<ShopProductDetailPage />} />
              <Route path="/order-success" element={<OrderSuccessPage />} /> {/* Thêm route này */}
              <Route path="/order-fail" element={<OrderFailPage />} />
            </Route>

            <Route path="/admin/login" element={<LoginPage />} />

            <Route path="/admin" element={<ProtectedRoute adminOnly={true} redirectPath="/admin/login" />}>
              <Route element={<AdminWrapper />}>

                <Route index element={<Home />} />

                {/* PRODUCTS */}
                <Route path="products" element={<ProductListPage />} />
                <Route path="products/add" element={<CreateProductPage />} />
                <Route path="products/trash" element={<TrashProductPage />} />

                <Route path="products/edit/:id" element={<EditProductPage />} />
                <Route path="/admin/products/view/:id" element={<ProductDetailPage />} />
                <Route path="products/:productId/variants" element={<ProductVariantList />} />

                {/* CATEGORIES */}
                <Route path="categories" element={<CategoryListPage />} />
                <Route path="categories/add" element={<CreateCategoryPage />} />
                <Route path="categories/edit/:id" element={<EditCategoryPage />} />

                {/* ORDERS */}
                <Route path="orders" element={<OrderListPage />} />
                <Route path="orders/:id" element={<OrderListPage />} />

                {/* USERS */}
                <Route path="users" element={<UserListPage />} />
                <Route path="users/add" element={<CreateUserPage />} />

                <Route path="users/edit/:id" element={<UserListPage />} />

                {/* BRANDS */}
                <Route path="brands" element={<BrandListPage />} />
                <Route path="brands/add" element={<BrandListPage />} />
                <Route path="brands/edit/:id" element={<BrandListPage />} />
              </Route>
            </Route>

            <Route path="*" element={<div>404 - Không tìm thấy trang</div>} />
          </Routes>
        </CartProvider>
      </Router>
    </AuthProvider>
  );
}

export default App;