import { useEffect, useState } from "react";

function Inventory() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("groceryItems")) || [];

    setItems(data);
  }, []);

  const deleteItem = (id) => {
    const updated =
      items.filter(item => item._id !== id);

    localStorage.setItem(
      "groceryItems",
      JSON.stringify(updated)
    );

    setItems(updated);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Inventory</h1>

      <div style={styles.grid}>
        {items.map(item => (
          <div key={item._id} style={styles.card}>
            <h2>{item.name}</h2>

            <p>📦 Category: {item.category}</p>

            <p>
              📊 Quantity:
              {" "}
              {item.quantity}
              {" "}
              {item.unit}
            </p>

            <p>
              ⚠ Min Stock:
              {" "}
              {item.minStock}
            </p>

            <p>
              📅 Expiry:
              {" "}
              {item.expiryDate}
            </p>

            <button
              onClick={() => deleteItem(item._id)}
              style={styles.button}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#020617",
    color: "white",
    padding: "30px"
  },

  title: {
    marginBottom: "25px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(280px,1fr))",
    gap: "20px"
  },

  card: {
    background:
      "linear-gradient(135deg,#1e293b,#0f172a)",
    padding: "20px",
    borderRadius: "18px",
    boxShadow:
      "0 10px 30px rgba(0,0,0,.35)"
  },

  button: {
    marginTop: "15px",
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    background: "#ef4444",
    color: "white",
    cursor: "pointer"
  }
};

export default Inventory;