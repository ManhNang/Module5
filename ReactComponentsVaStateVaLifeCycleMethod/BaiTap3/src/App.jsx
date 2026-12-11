import ExpandableSection from "./components/ExpandableSection";

function App() {
  return (
    <div style={{ padding: "20px", maxWidth: "600px", fontFamily: "sans-serif" }}>
      <h1 style={{ backgroundColor: "#4CAF50", color: "white", padding: "12px 16px" }}>
        Conditional Rendering
      </h1>

      <ExpandableSection
        expandLabel="Xem giới thiệu"
        collapseLabel="Đóng giới thiệu"
      >
        <h3>Giới thiệu</h3>
        <p style={{ lineHeight: "1.6" }}>
          Trong ReactJs, đôi khi bạn có một số component và tùy thuộc vào từng điều
          kiện ví dụ như trạng thái của state, props,... mà bạn muốn hiển thị một
          hoặc một số component nào đó. Khi đó bạn có thể sử dụng Conditional
          rendering để render ra component mà bạn mong muốn.
        </p>
      </ExpandableSection>
    </div>
  );
}

export default App;