import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./components/header/Header";
import { TopPan } from "./components/topPan/TopPan";
import { Home } from "./components/home/Home";
import VideoPlayerPage from "./components/videoplayerpage/videoPlayerPage";

function App() {
  return (
    // <>
    //   <Header />
    //   <TopPan />
    //   <Home />
    //  </>
    <Router>
      <Routes>
       
        <Route path="/" element={<Home />}/>
        <Route path="/player" element={<VideoPlayerPage />} />
      </Routes>
    </Router>
  );
}

export default App;
