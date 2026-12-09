import React from 'react';
import ReactDOM from 'react-dom/client';

// Khai báo mảng chứa danh sách các loại quả
const fruits = ['Apple', 'Banana', 'Orange', 'Apricot', 'Black rowan', 'Cranberry'];

// Tạo phần tử JSX hiển thị tiêu đề và danh sách
const element = (
    <div>
        <h1>List of fruits</h1>
        <ul>
            {fruits.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
    </div>
);

// Khởi tạo gốc render và hiển thị lên giao diện
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(element);