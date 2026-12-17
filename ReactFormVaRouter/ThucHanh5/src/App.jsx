import React from "react";
import { Routes, Route } from "react-router-dom";
import Category from "./components/Category";
import Product from "./components/Product";

function App() {
    return (
        <Routes>
            {/* Trang chủ chứa dropdown chọn danh mục */}
            <Route path="/" element={<Category />} />

            {/* Trang hiển thị chi tiết theo categoryId động */}
            <Route path="/product/:categoryId" element={<Product />} />
        </Routes>
    );
}

export default App;