function ShoppingList() {

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "white",
        padding: "30px"
      }}
    >

      <h1>Shopping List</h1>

      <div
        style={{
          marginTop: "20px",
          background: "#111827",
          padding: "20px",
          borderRadius: "12px"
        }}
      >

        <p>• Rice</p>
        <p>• Milk</p>
        <p>• Bread</p>
        <p>• Eggs</p>

      </div>

    </div>

  );
}

export default ShoppingList;