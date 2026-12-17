import React from "react";
import { Routes, Route } from "react-router-dom";
import Category from "./components/Category";
import Product from "./components/Product";

function App() {
    return (
        <Routes>
            {/* Trang chính chứa danh sách chọn hãng xe */}
            <Route path="/" element={<Category />} />

            {/* Trang hiển thị chi tiết sản phẩm nhận dữ liệu qua router state */}
            <Route path="/product" element={<Product />} />
        </Routes>
    );
}

export default App;