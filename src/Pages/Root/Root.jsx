import React from "react";
import NavBar from "../../Components/Header/NavBar";
import { Outlet } from "react-router";
import Footer from "../../Components/Footer/Footer";
import { ToastContainer } from "react-toastify";

const Root = () => {
  return (
    <>
      <div className="max-w-6xl mx-auto">
        <NavBar />
        <Outlet />
      </div>
      <Footer />
      <ToastContainer/>
    </>
  );
};

export default Root;
