import { useState } from "react";
import API from "../api/api";

function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name,
      price: Number(price),
      category
    };

    const res = await API.post("/product/add-product", data);
    alert(res.data.message);

    setName("");
    setPrice("");
    setCategory("");
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h3>Add Product</h3>

      <div className="form-group">
        <label>Product Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>Price</label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>Category</label>
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
      </div>

      <button className="btn btn-primary" type="submit">
        Add
      </button>
    </form>
  );
}

export default AddProduct;
