import { useState } from "react";
import Home from "./components/Home";

function App() {
    // Khai báo state 'isLoggedIn' để theo dõi trạng thái đăng nhập (mặc định là false)
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Hàm chuyển trạng thái thành đã đăng nhập
    const handleLogIn = () => {
        setIsLoggedIn(true);
    };

    // Hàm chuyển trạng thái thành chưa đăng nhập
    const handleLogOut = () => {
        setIsLoggedIn(false);
    };

    return (
        <div style={{ textAlign: "center" }}>
            {/* Sử dụng toán tử ba ngôi để render giao diện theo điều kiện isLoggedIn */}
            {isLoggedIn ? (
                <Home onLogOut={handleLogOut} />
            ) : (
                <div>
                    <h1>Please Log in</h1>
                    <button onClick={handleLogIn}>Log in</button>
                </div>
            )}
        </div>
    );
}

export default App;