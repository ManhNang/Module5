import { useEffect, useState } from "react";

function App() {
    // Khai báo state 'color' với giá trị khởi tạo là "black"
    const [color, setColor] = useState("black");

    useEffect(() => {
        // Thiết lập bộ đếm thời gian 3000ms (3 giây)
        const timer = setTimeout(() => {
            setColor("pink");
        }, 3000);

        // Cleanup function: Hủy bộ đếm nếu component bị unmount trước khi hết 3 giây
        return () => clearTimeout(timer);
    }, []); // Mảng phụ thuộc rỗng ([]) đảm bảo useEffect chỉ chạy 1 lần khi mounting

    return (
        <div>
            <div
                style={{
                    backgroundColor: color,
                    paddingTop: 20,
                    width: 400,
                    height: 80,
                    margin: "auto"
                }}
            />
        </div>
    );
}

export default App;