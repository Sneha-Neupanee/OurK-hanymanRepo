import React from "react";
import { Outlet } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Header from "./components/Header";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Outlet /> {/* 👈 All pages (Home, About, Book, etc.) render here */}
      </main>
      <Footer />
    </>
  );
};

export default App;
