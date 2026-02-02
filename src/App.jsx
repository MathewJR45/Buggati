import React from "react";
import { Routes, Route } from "react-router-dom";
import Try from "./components/Try";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Detail from "./components/Detail";
import Collection from "./components/Collection";
import Record from "./components/Record";
import Innova from "./components/Innova";
import Footer from "./components/Footer";
import StoreNavbar from "./components/StoreNavbar";
import Store from "./pages/Store";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  return (
    <>
      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
              <Record />
              <Detail />
              <Collection />
              <Innova />
              <Footer />
            </>
          }
        />
        <Route
          path="/store"
          element={
            <>
              <StoreNavbar />
              <Store />
             <Footer />
            </>
          }
        />
              <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;
