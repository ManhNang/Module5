import { useEffect } from "react";

function Hello() {
    useEffect(() => {
        // Hàm cleanup trả về trong useEffect sẽ chạy ngay trước khi component bị unmount
        return () => {
            alert("The component is going to be unmounted");
        };
    }, []); // Mảng phụ thuộc rỗng ([]) đảm bảo chỉ thiết lập cơ chế cleanup một lần khi component mount

    return <h1>Hello World!!!</h1>;
}

export default Hello;