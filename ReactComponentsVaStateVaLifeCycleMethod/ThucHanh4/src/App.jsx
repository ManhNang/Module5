import { useState } from "react";
import Hello from "./components/Hello";

function App() {
    // Khai báo state 'show' để điều khiển ẩn/hiện component Hello
    const [show, setShow] = useState(true);

    return (
        <div style={{ textAlign: "center", marginTop: 50 }}>
            {/* Conditional rendering: Chỉ vẽ Hello khi show là true */}
            {show && <Hello />}
            <button onClick={() => setShow(false)}>Delete the component</button>
        </div>
    );
}

export default App;