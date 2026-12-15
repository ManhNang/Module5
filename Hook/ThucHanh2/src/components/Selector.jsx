import {useState, useEffect} from "react";

function Selector() {
    //Khởi tạo State lưu giá trị value chọn từ  thẻ Select
    const [selected, setSelected] = useState("0");
     // Khởi tạo state lưu tên khóa học hiển thị ra màn hình
    const [valueSelected, setValueSelected] = useState("");

    // Hàm xử lý khi người dùng thay đổi lựa chọn
    const choice = (e) => {
        setSelected(e.target.value);
    };

    // useEffect lắng nghe sự thay đổi của giá trị 'selected'
    useEffect(() => {
        switch (selected) {
            case "0":
                setValueSelected("Java");
                break;
            case "1":
                setValueSelected("Angular");
                break;
            case "2":
                setValueSelected("Javascript");
                break;
            case "3":
                setValueSelected("Php");
                break;
            default:
                setValueSelected("Unknown");
        }
    }, [selected]);

    return (
        <div style={{ padding: "20px" }}>
            Khóa học:{" "}
            <select value={selected} onChange={choice}>
                <option value="0">Java</option>
                <option value="1">Angular</option>
                <option value="2">Javascript</option>
                <option value="3">Php</option>
            </select>
            <h2 style={{ marginTop: "20px" }}>Your selected: {valueSelected}</h2>
        </div>
    );
}

export default Selector;