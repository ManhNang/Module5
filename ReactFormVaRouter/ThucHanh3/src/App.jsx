import React, { useState } from "react";
import { Formik } from "formik";
import "./App.css";

export default function App() {
    // Biểu thức chính quy (Regex) dùng để kiểm tra định dạng Email
    const REGEX = {
        email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
    };

    // Khởi tạo state lưu trữ dữ liệu nhập của người dùng
    const [form, setForm] = useState({});

    // Hàm cập nhật state khi ô nhập liệu thay đổi giá trị
    function handleChange(event) {
        setForm({
            ...form,
            [event.target.name]: event.target.value,
        });
    }
    
    // Hàm kiểm tra tính hợp lệ của dữ liệu (trả về object chứa các lỗi)
    function handleValidate() {
        const errors = {};

        // Kiểm tra trường Email
        if (!form.email) {
            errors.email = "Required";
        } else if (!REGEX.email.test(form.email)) {
            errors.email = "Invalid email address";
        }

        // Kiểm tra trường Password
        if (!form.password) {
            errors.password = "Required";
        }

        return errors;
    }

    // Hàm xử lý sau khi tất cả dữ liệu đã hợp lệ
    function handleSubmit() {
        alert("Login successfully!!!");
    }

    return (
        <div style={{ maxWidth: 400, margin: "0 auto", padding: 20 }}>
            <h1>Login</h1>
            <Formik
                initialValues={form}
                validate={handleValidate}
                onSubmit={handleSubmit}
            >
                {/* Trích xuất các thuộc tính hỗ trợ từ Formik */}
                {({ errors, handleSubmit }) => (
                    <form onSubmit={handleSubmit}>
                        {/* Ô nhập Email */}
                        <div className={`custom-input ${errors.email ? "custom-input-error" : ""}`}>
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={form.email || ""}
                                onChange={handleChange}
                            />
                            {errors.email && <p className="error">{errors.email}</p>}
                        </div>

                        {/* Ô nhập Password */}
                        <div className={`custom-input ${errors.password ? "custom-input-error" : ""}`}>
                            <label>Password</label>
                            <input
                                type="password"
                                name="password"
                                value={form.password || ""}
                                onChange={handleChange}
                            />
                            {errors.password && <p className="error">{errors.password}</p>}
                        </div>

                        {/* Nút Submit */}
                        <button type="submit">Submit</button>
                    </form>
                )}
            </Formik>
        </div>
    );
}