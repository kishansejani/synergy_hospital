import React from "react";
import { ToastContainer } from "react-toastify";
import { Outlet } from "react-router";

import "react-toastify/dist/ReactToastify.css"; 

function App() {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        draggable={false}
        pauseOnHover={false}
        theme="colored"
      />
      <Outlet />
    </>
  );
}

export default App;
