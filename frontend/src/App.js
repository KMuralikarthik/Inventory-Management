import React from "react";
import AddProduct from "./components/AddProduct";
import ProductTable from "./components/ProductTable";

function App() {
  return (
    <div className="App">
      <h1>Inventory Management System</h1>
      <AddProduct />
      <ProductTable />
    </div>
  );
}

export default App;