import React from "react";
import { useParams } from "react-router-dom";
import "../App.css";

function Product() {
    // Trích xuất tham số categoryId từ URL động
    const { categoryId } = useParams();

    return (
        <div className="app-container">
            <h3>Id selected:</h3>
            <p className="category-id">{categoryId}</p>
        </div>
    );
}

export default Product;