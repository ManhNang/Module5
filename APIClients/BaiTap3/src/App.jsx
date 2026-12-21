import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserList from "./pages/UserList";
import UserDetail from "./pages/UserDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/add" element={<UserDetail />} />
        <Route path="/edit/:id" element={<UserDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;