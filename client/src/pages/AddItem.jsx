import { useState } from "react";
import { toast } from "react-toastify";

function AddItem() {

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: "",
    unit: "",
    minStock: "",
    expiryDate: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const existing =
      JSON.parse(localStorage.getItem("groceryItems")) || [];

    const newItem = {
      _id: Date.now().toString(),
      ...formData,
      quantity: Number(formData.quantity),
      minStock: Number(formData.minStock)
    };

    existing.push(newItem);

    localStorage.setItem(
      "groceryItems",
      JSON.stringify(existing)
    );

    toast.success("Item Added Successfully");

    setFormData({
      name: "",
      category: "",
      quantity: "",
      unit: "",
      minStock: "",
      expiryDate: ""
    });
  };

  return (

    <div style={styles.container}>

      <form style={styles.card} onSubmit={handleSubmit}>

        <h1 style={styles.title}>
          🛒 Add Grocery Item
        </h1>

        <input
          name="name"
          placeholder="Item Name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          name="unit"
          placeholder="Unit (kg, pcs, litre)"
          value={formData.unit}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          type="number"
          name="minStock"
          placeholder="Minimum Stock"
          value={formData.minStock}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          type="date"
          name="expiryDate"
          value={formData.expiryDate}
          onChange={handleChange}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Add Item
        </button>

      </form>

    </div>

  );
}

const styles = {

  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg,#020617,#0f172a)"
  },

  card: {
    width: "450px",
    background: "#111827",
    padding: "35px",
    borderRadius: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    boxShadow: "0px 15px 40px rgba(0,0,0,0.4)"
  },

  title: {
    color: "white",
    textAlign: "center",
    marginBottom: "10px"
  },

  input: {
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #334155",
    background: "#1e293b",
    color: "white",
    fontSize: "15px"
  },

  button: {
    padding: "15px",
    border: "none",
    borderRadius: "10px",
    background:
      "linear-gradient(135deg,#22c55e,#16a34a)",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "bold"
  }

};

export default AddItem;