import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5001/api/auth/login",
        formData
      );

      localStorage.setItem("token", res.data.token);

      alert("Login Successful 🚀");

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      alert("Invalid Email or Password");

    }

  };

  return (

    <div style={styles.container}>

      <form style={styles.card} onSubmit={handleLogin}>

        <h1 style={styles.title}>
          Smart Grocery Manager
        </h1>

        <p style={styles.subtitle}>
          Manage inventory smarter 🛒
        </p>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>
          Login
        </button>

        <p style={styles.text}>
          Don’t have an account?
          <Link to="/register" style={styles.link}>
            Register
          </Link>
        </p>

      </form>

    </div>

  );
}

const styles = {

  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #020617, #0f172a)"
  },

  card: {
    width: "400px",
    padding: "35px",
    borderRadius: "18px",
    background: "#111827",
    boxShadow: "0px 0px 30px rgba(0,0,0,0.5)",
    display: "flex",
    flexDirection: "column",
    gap: "18px"
  },

  title: {
    color: "white",
    textAlign: "center",
    fontSize: "32px",
    marginBottom: "5px"
  },

  subtitle: {
    color: "#94a3b8",
    textAlign: "center",
    marginBottom: "15px"
  },

  input: {
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #334155",
    fontSize: "16px",
    outline: "none",
    background: "#1e293b",
    color: "white"
  },

  button: {
    padding: "15px",
    borderRadius: "10px",
    border: "none",
    background: "#22c55e",
    color: "white",
    fontSize: "17px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  text: {
    color: "white",
    textAlign: "center"
  },

  link: {
    color: "#38bdf8",
    marginLeft: "5px",
    textDecoration: "none"
  }

};

export default Login;