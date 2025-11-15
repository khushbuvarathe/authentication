import React, { useState } from "react";
import Login from "./components/Login ";
import Register from "./components/Register";

const App = () => {
  const [toggle, setToggle] = useState(true); // true = Login, false = Register

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-semibold text-center mb-4">LOGIN</h1>

        {toggle ? (
          <Login setToggle={setToggle} />
        ) : (
          <Register setToggle={setToggle} />
          
        )}
      </div>
    </div>
  );
};

export default App;