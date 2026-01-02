import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { userAPI } from "../api/api";
import toast from "react-hot-toast";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    userName: "",
    userPassword: "",
    address: "",
    city: ""
  });

  const handleSignup = async () => {
    try {
      await userAPI.post("/user", form);
      toast.success("Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      console.error(err);
      toast.error("Signup failed");
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>

      <div
        style={{
          flex: 1,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1540189549336-e6e99c3679fe')",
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
        <h1>Sign Up</h1>

        <input
          placeholder="Name"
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

        <input
          placeholder="Address"
          value={form.address}
          onChange={e => setForm({ ...form, address: e.target.value })}
          style={inputStyle}
        />

        <input
          placeholder="City"
          value={form.city}
          onChange={e => setForm({ ...form, city: e.target.value })}
          style={inputStyle}
        />

        <button onClick={handleSignup} style={btnStyle}>
          Sign Up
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

export default Signup;
