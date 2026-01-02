import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function NavBar() {
    const navigate = useNavigate();
    const location = useLocation();

    const [user, setUser] = useState(null);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const syncUser = () => {
            const storedUser = localStorage.getItem("user");
            setUser(storedUser ? JSON.parse(storedUser) : null);
        };

        syncUser();
        window.addEventListener("userChanged", syncUser);

        return () => window.removeEventListener("userChanged", syncUser);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        window.dispatchEvent(new Event("userChanged"));
        navigate("/");
    };

    if (["/", "/login", "/signup"].includes(location.pathname)) {
        return null;
    }


    return (
        <div
            style={{
                padding: "15px",
                background: "#222",
                color: "white",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}
        >
            <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/home")}>
                🍔 Food Delivery
            </h2>

            {!user && (
                <div>
                    <button onClick={() => navigate("/signup")} style={btnStyle}>
                        Sign Up
                    </button>
                    <button onClick={() => navigate("/login")} style={btnStyle}>
                        Login
                    </button>
                </div>
            )}

            {user && (
                <div style={{ position: "relative" }}>
                    <div
                        onClick={() => setOpen(!open)}
                        style={{
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: "6px"
                        }}
                    >
                        {user.userName} ▼
                    </div>

                    {open && (
                        <div style={dropdownStyle}>
                            <div onClick={handleLogout} style={itemStyle}>
                                Logout
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

const btnStyle = {
    marginLeft: "10px",
    padding: "6px 12px",
    background: "#ff4d4d",
    border: "none",
    color: "white",
    borderRadius: "4px",
    cursor: "pointer"
};

const dropdownStyle = {
    position: "absolute",
    right: 0,
    top: "30px",
    background: "white",
    color: "black",
    borderRadius: "4px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    minWidth: "100px"
};

const itemStyle = {
    padding: "10px",
    cursor: "pointer"
};

export default NavBar;
