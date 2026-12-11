import Welcome from "./components/Welcome";

function App() {
    return (
        <div className="App">
            {/* Truyền thuộc tính name với giá trị "Admin" xuống component Welcome */}
            <Welcome name="Admin" />
        </div>
    );
}

export default App;