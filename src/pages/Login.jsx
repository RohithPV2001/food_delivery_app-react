import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { userAPI } from "../api/api";
import toast from "react-hot-toast";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    userName: "",
    userPassword: ""
  });

const handleLogin = async () => {
  try {
    const res = await userAPI.get(
      `/user/login?userName=${form.userName}&userPassword=${form.userPassword}`
    );

    toast.success("Login successful!");
    localStorage.setItem("user", JSON.stringify(res.data));
    window.dispatchEvent(new Event("userChanged"));
    navigate("/home");
  } catch (err) {
    toast.error("Invalid credentials");
  }
};

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      
      <div
        style={{
          flex: 1,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />

      <div
        style={{
          width: "400px",
          padding: "40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center"
        }}
      >
        <h1>Login</h1>

        <input
          placeholder="Username"
          value={form.userName}
          onChange={e => setForm({ ...form, userName: e.target.value })}
          style={inputStyle}
        />

        <input
          placeholder="Password"
          type="password"
          value={form.userPassword}
          onChange={e => setForm({ ...form, userPassword: e.target.value })}
          style={inputStyle}
        />

        <button onClick={handleLogin} style={btnStyle}>
          Login
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  marginTop: "10px",
  borderRadius: "5px",
  border: "1px solid #ccc"
};

const btnStyle = {
  marginTop: "20px",
  padding: "12px",
  background: "#ff4d4d",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

export default Login;
