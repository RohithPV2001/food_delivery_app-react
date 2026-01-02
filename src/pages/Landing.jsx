import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex", height: "100vh" }}>

      <div style={{
        flex: 1,
        backgroundImage: "url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display:"flex"
      }} />
      <div style={{
        width: "400px",
        padding: "40px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center"
      }}>
        <h1>Welcome 🍔</h1>
        <p>Order your favorite food now</p>

        <button onClick={() => navigate("/signup")} style={btnStyle}>Sign Up</button>
        <button onClick={() => navigate("/login")} style={{ ...btnStyle, background: "#222" }}>Login</button>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "12px",
  marginTop: "15px",
  border: "none",
  borderRadius: "6px",
  background: "#ff4d4d",
  color: "white",
  cursor: "pointer"
};

export default Landing;
