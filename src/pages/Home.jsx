import { useEffect, useState } from "react";
import { restuarantAPI } from "../api/api";
import { useNavigate } from "react-router-dom";

const restaurantImages = {
  1: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  2: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
  3: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
  4: "https://images.unsplash.com/photo-1544025162-d76694265947",
  5: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
};

function Home() {
  const [restuarants, setRestuarants] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    restuarantAPI
      .get("/restuarant")
      .then((res) => setRestuarants(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Restaurants</h1>

      <div style={styles.grid}>
        {restuarants.map((r) => (
          <div key={r.id} style={styles.card}>
            <img
              src={restaurantImages[r.id] || restaurantImages[5]}
              alt={r.name}
              style={styles.image}
            />

            <div style={styles.content}>
              <h2 style={styles.name}>{r.name}</h2>
              <p style={styles.desc}>{r.restuarantDescription}</p>
              <p style={styles.text}><b>Address:</b> {r.address}</p>
              <p style={styles.text}><b>City:</b> {r.city}</p>

              <button
                style={styles.button}
                onClick={() => navigate(`/menu/${r.id}`)}
              >
                Order Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;

const styles = {
  page: {
    padding: "30px",
    background: "#f8f9fa",
    minHeight: "100vh",
  },

  title: {
    textAlign: "center",
    marginBottom: "25px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
  },

  card: {
    background: "white",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },

  image: {
    width: "100%",
    height: "250px",
    objectFit: "cover",
  },

  content: {
    padding: "12px",
  },

  name: {
    margin: "4px 0 6px",
    fontSize: "18px",
  },

  desc: {
    color: "#555",
    fontSize: "13px",
    marginBottom: "6px",
  },

  text: {
    fontSize: "12px",
    color: "#444",
    marginBottom: "4px",
  },

  button: {
    marginTop: "8px",
    padding: "8px",
    width: "100%",
    background: "#ff4d4d",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "14px",
  },
};
