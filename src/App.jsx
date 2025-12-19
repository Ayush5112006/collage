import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Attendance from "./components/Attendance";
import Fees from "./components/Fees";
import Gallery from "./components/Gallery";
import Homework from "./components/Homework";
import TimeTable from "./components/TimeTable";
import Achievement from "./components/Achievement";
import NoticeBoard from "./components/NoticeBoard";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Attendance />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/fees" element={<Fees />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/homework" element={<Homework />} />
            <Route path="/timetable" element={<TimeTable />} />
            <Route path="/achievement" element={<Achievement />} />
            <Route path="/notice" element={<NoticeBoard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
