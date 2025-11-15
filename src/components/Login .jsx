import React, { useState } from "react";

const Login = ({ setToggle }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const validate = () => {
    if (!form.email || !form.password) {
      setError("Please fill all fields");
      return false;
    }

    const re = /\S+@\S+\.\S+/;  
    if (!re.test(form.email)) {
      setError("Enter a valid email");
      return false;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    alert("Login Successful (React Only)");
  };

  return (
    <div>
      <h2 className="text-xl font-medium mb-3">Login</h2>

      {error && <p className="text-red-600 text-sm mb-2">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          className="w-full p-2 border rounded"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          className="w-full p-2 border rounded"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button className="w-full py-2 bg-blue-600 text-white rounded" type="submit">
          Login
        </button>
      </form>

      <p className="mt-4 text-sm text-center">
        Don't have an account?{" "}
        <span
          className="text-blue-600 cursor-pointer"
          onClick={() => setToggle(false)}
        >
          Register here
        </span>
      </p>
    </div>
  );
};

export default Login;
