
import { useState } from "react";
import "./Signup.css";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {

    const [formData,setFormData] = useState({
        name: "",
        email: "",
        password: "",
    })
    
    // console.log(formData);
    const navigate = useNavigate()
    

 const handlerSubmit = async (e) => {
  e.preventDefault();

  try {
    const data = await fetch(
      "http://localhost:5000/api/auth/signup",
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
      alert("Signup Successfully! 🎉");
    } else {
        alert(response.message);
    }
      setFormData({
          name: "",
          email: "",
          password: "",
        });
    navigate("/login",{replace:true})

  } catch (error) {
    console.log(error);
    alert("Something went wrong!");
  }
};
  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>Create Account</h2>
        <p className="subtitle">
          Sign up to get started with your account
        </p>

        <form onSubmit={handlerSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
               value={formData.name}
        onChange={(e) =>
          setFormData({
            ...formData,
            name: e.target.value,
          })
        }
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
               value={formData.email}
        onChange={(e) =>
          setFormData({
            ...formData,
            email: e.target.value,
          })
        }
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
               value={formData.password}
        onChange={(e) =>
          setFormData({
            ...formData,
            password: e.target.value,
          })
        }
            />
          </div>

          {/* <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
            />
          </div> */}

          <button type="submit" className="signup-btn">
            Create Account
          </button>
        </form>

        <p className="login-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
