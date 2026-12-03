import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Signup.css";


const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handlerSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const response = await data.json();

      console.log(response);

      if (response.status === true) {
        // Store JWT token
        localStorage.setItem("token", response.token);

        alert("Login Successfully!");

        navigate("/dashboard");
      } else {
        alert(response.message);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handlerSubmit}>
        <h2>Login Account</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={(e) =>
            setFormData({
              ...formData,
              email: e.target.value,
            })
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={(e) =>
            setFormData({
              ...formData,
              password: e.target.value,
            })
          }
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;