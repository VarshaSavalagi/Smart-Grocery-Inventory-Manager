import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import API from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    name: "",
    email: "",
    password: ""

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]: e.target.value

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.post(
        "/auth/register",
        formData
      );

      alert("Registration Successful");

      navigate("/login");

    } catch (error) {

      console.log(error);

      alert("Registration Failed");

    }

  };

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.title}>
          Smart Grocery Manager
        </h1>

        <p style={styles.subtitle}>
          Create your account 🚀
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>

            Register

          </button>

        </form>

        <p style={styles.text}>

          Already have an account?

          <Link to="/login">
            {" "}Login
          </Link>

        </p>

      </div>

    </div>

  );
}

const styles = {

  container: {

    height: "100vh",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    background: "#0f172a"

  },

  card: {

    width: "400px",

    padding: "35px",

    background: "#1e293b",

    borderRadius: "18px",

    boxShadow: "0px 0px 20px rgba(0,0,0,0.3)"

  },

  title: {

    textAlign: "center",

    color: "white",

    marginBottom: "10px"

  },

  subtitle: {

    textAlign: "center",

    color: "#cbd5e1",

    marginBottom: "30px"

  },

  input: {

    width: "100%",

    padding: "14px",

    marginBottom: "18px",

    borderRadius: "8px",

    border: "1px solid #475569",

    background: "#ffffff",

    color: "#000000",

    fontSize: "16px",

    outline: "none",

    boxSizing: "border-box"

  },

  button: {

    width: "100%",

    padding: "14px",

    background: "#22c55e",

    color: "white",

    border: "none",

    borderRadius: "8px",

    fontWeight: "bold",

    fontSize: "16px",

    cursor: "pointer"

  },

  text: {

    marginTop: "20px",

    textAlign: "center",

    color: "white"

  }

};

export default Register;