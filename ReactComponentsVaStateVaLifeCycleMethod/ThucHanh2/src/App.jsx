import { useState } from "react";

function App() {
    // Khai báo state 'number' với giá trị khởi tạo là 0
    const [number, setNumber] = useState(0);

    // Hàm xử lý tăng giá trị
    const increase = () => {
        setNumber(number + 1);
    };

    // Hàm xử lý giảm giá trị
    const decrease = () => {
        setNumber(number - 1);
    };

    return (
        <div style={{ textAlign: "center", padding: 30 }}>
            <button onClick={decrease}>Decrease</button>
            <span style={{ padding: 10 }}>{number}</span>
            <button onClick={increase}>Increase</button>
        </div>
    );
}

export default App;