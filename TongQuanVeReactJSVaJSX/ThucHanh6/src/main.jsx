import ReactDOM from "react-dom/client";

// Khởi tạo gốc render tại phần tử HTML có id="root"
const root = ReactDOM.createRoot(document.getElementById("root"));

// Hàm cập nhật và render thời gian hiện tại
const tick = () => {
    const now = new Date();

    // Định dạng ngày theo chuỗi dd/mm/yyyy
    const day = now.getDate().toString().padStart(2, '0');
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const year = now.getFullYear();
    const dateString = `${day}/${month}/${year}`;

    // Định dạng giờ theo chuỗi hh:mm:ss
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const timeString = `${hours}:${minutes}:${seconds}`;

    // Render JSX chứa thời gian ra giao diện
    root.render(
        <div style={{ textAlign: "center", fontFamily: "sans-serif", marginTop: "50px" }}>
            <h1>Hello, world!</h1>
            <h2>It is {dateString} – {timeString}.</h2>
        </div>
    );
};

// Gọi hàm tick() mỗi 1000ms (1 giây) để cập nhật thời gian liên tục
setInterval(tick, 1000);