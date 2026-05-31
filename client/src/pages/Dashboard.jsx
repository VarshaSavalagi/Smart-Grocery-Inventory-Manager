import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Dashboard() {

  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = () => {

    const data =
      JSON.parse(localStorage.getItem("groceryItems")) || [];

    setItems(data);
  };

  const lowStock = items.filter(
    item => Number(item.quantity) <= Number(item.minStock)
  );

  const expiryItems = items.filter(item => {

    if (!item.expiryDate) return false;

    const today = new Date();

    const expiry = new Date(item.expiryDate);

    const diff =
      (expiry - today) / (1000 * 60 * 60 * 24);

    return diff <= 7;

  });

  return (

    <div style={styles.container}>

      {/* Sidebar */}

      <div style={styles.sidebar}>

        <h2 style={styles.logo}>
          🛒 Smart Grocery
        </h2>

        <Link to="/dashboard" style={styles.link}>
          📊 Dashboard
        </Link>

        <Link to="/inventory" style={styles.link}>
          📦 Inventory
        </Link>

        <Link to="/add-item" style={styles.link}>
          ➕ Add Item
        </Link>

        <Link to="/shopping-list" style={styles.link}>
          📝 Shopping List
        </Link>

      </div>

      {/* Main */}

      <div style={styles.main}>

        <h1 style={styles.heading}>
          Grocery Dashboard
        </h1>

        <p style={styles.subHeading}>
          Monitor inventory, low stock alerts and expiry warnings.
        </p>

        {/* Stats */}

        <div style={styles.cards}>

          <div style={styles.blueCard}>
            <h2>{items.length}</h2>
            <p>Total Items</p>
          </div>

          <div style={styles.greenCard}>
            <h2>{lowStock.length}</h2>
            <p>Low Stock</p>
          </div>

          <div style={styles.orangeCard}>
            <h2>{expiryItems.length}</h2>
            <p>Expiry Alerts</p>
          </div>

        </div>

        {/* Low Stock */}

        <div style={styles.section}>

          <h2>⚠️ Low Stock Alerts</h2>

          {
            lowStock.length === 0
              ? (
                <p style={styles.empty}>
                  No Low Stock Items
                </p>
              )
              : (
                lowStock.map(item => (

                  <div
                    key={item._id}
                    style={styles.alert}
                  >
                    {item.name}
                    {" "}
                    is running low
                    {" "}
                    ({item.quantity} {item.unit})
                  </div>

                ))
              )
          }

        </div>

        {/* Expiry */}

        <div style={styles.section}>

          <h2>⏰ Expiry Alerts</h2>

          {
            expiryItems.length === 0
              ? (
                <p style={styles.empty}>
                  No Expiry Alerts
                </p>
              )
              : (
                expiryItems.map(item => (

                  <div
                    key={item._id}
                    style={styles.expiry}
                  >
                    {item.name}
                    {" "}
                    expiring on
                    {" "}
                    {item.expiryDate}
                  </div>

                ))
              )
          }

        </div>

        {/* Recent Items */}

        <div style={styles.section}>

          <h2>📦 Inventory Overview</h2>

          <div style={styles.inventoryGrid}>

            {
              items.slice(0, 6).map(item => (

                <div
                  key={item._id}
                  style={styles.inventoryCard}
                >

                  <h3>{item.name}</h3>

                  <p>
                    Category:
                    {" "}
                    {item.category}
                  </p>

                  <p>
                    Qty:
                    {" "}
                    {item.quantity}
                    {" "}
                    {item.unit}
                  </p>

                </div>

              ))
            }

          </div>

        </div>

      </div>

    </div>

  );
}

const styles = {

  container: {
    display: "flex",
    minHeight: "100vh",
    background: "#020617",
    color: "white"
  },

  sidebar: {
    width: "250px",
    background: "#0f172a",
    padding: "25px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    borderRight: "1px solid #1e293b"
  },

  logo: {
    marginBottom: "30px"
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "17px"
  },

  main: {
    flex: 1,
    padding: "35px"
  },

  heading: {
    fontSize: "32px",
    marginBottom: "5px"
  },

  subHeading: {
    color: "#94a3b8",
    marginBottom: "30px"
  },

  cards: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },

  blueCard: {
    background:
      "linear-gradient(135deg,#3b82f6,#06b6d4)",
    padding: "30px",
    borderRadius: "20px",
    width: "250px",
    boxShadow:
      "0px 10px 30px rgba(0,0,0,0.3)"
  },

  greenCard: {
    background:
      "linear-gradient(135deg,#10b981,#22c55e)",
    padding: "30px",
    borderRadius: "20px",
    width: "250px",
    boxShadow:
      "0px 10px 30px rgba(0,0,0,0.3)"
  },

  orangeCard: {
    background:
      "linear-gradient(135deg,#f59e0b,#fb923c)",
    padding: "30px",
    borderRadius: "20px",
    width: "250px",
    boxShadow:
      "0px 10px 30px rgba(0,0,0,0.3)"
  },

  section: {
    marginTop: "40px"
  },

  alert: {
    background: "#dc2626",
    padding: "15px",
    borderRadius: "12px",
    marginTop: "10px"
  },

  expiry: {
    background: "#f59e0b",
    color: "#111827",
    padding: "15px",
    borderRadius: "12px",
    marginTop: "10px",
    fontWeight: "bold"
  },

  empty: {
    color: "#94a3b8"
  },

  inventoryGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(220px,1fr))",
    gap: "20px",
    marginTop: "20px"
  },

  inventoryCard: {
    background: "#111827",
    padding: "20px",
    borderRadius: "15px",
    boxShadow:
      "0px 8px 20px rgba(0,0,0,0.3)"
  }

};

export default Dashboard;