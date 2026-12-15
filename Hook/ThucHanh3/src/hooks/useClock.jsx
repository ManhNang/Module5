import { useState, useEffect } from "react";

export default function useClock() {
    const [time, setTime] = useState("");
    const [ampm, setAmpm] = useState("");

    // Hàm cập nhật thời gian hệ thống
    const updateTime = () => {
        const dateInfo = new Date();
        let hour = 0;

        // Chuyển đổi giờ sang định dạng 12 giờ
        if (dateInfo.getHours() === 0) {
            hour = 12;
        } else if (dateInfo.getHours() > 12) {
            hour = dateInfo.getHours() - 12;
        } else {
            hour = dateInfo.getHours();
        }

        // Định dạng phút có 2 chữ số
        const minutes =
            dateInfo.getMinutes() < 10
                ? "0" + dateInfo.getMinutes()
                : dateInfo.getMinutes();

        // Định dạng giây có 2 chữ số
        const seconds =
            dateInfo.getSeconds() < 10
                ? "0" + dateInfo.getSeconds()
                : dateInfo.getSeconds();

        // Xác định giá trị AM hoặc PM
        const ampmValue = dateInfo.getHours() >= 12 ? "PM" : "AM";

        // Cập nhật trạng thái
        setAmpm(ampmValue);
        setTime(`${hour}:${minutes}:${seconds}`);
    };

    // Thiết lập timer cập nhật mỗi giây
    useEffect(() => {
        updateTime(); // Cập nhật ngay khi component mount
        const timer = setInterval(updateTime, 1000);

        // Dọn dẹp timer khi component unmount
        return () => clearInterval(timer);
    }, []);

    return [time, ampm];
}