import { useEffect, useState } from "react";
import API from "../api/api";

function ViewProducts() {
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  const loadProducts = async () => {
    const res = await API.get("/product/get-products");
    setProducts(res.data.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const deleteProduct = async (id) => {
    await API.delete(`/product/delete-product/${id}`);
    loadProducts();
  };

  const updateProduct = async (id) => {
    await API.put(`/product/update-product/${id}`, {
      name: editName,
      price: editPrice
    });

    setEditId(null);
    loadProducts();
  };

  return (
    <table className="product-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Price (₹)</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {products.map((p) => (
          <tr key={p._id}>
            <td>
              {editId === p._id ? (
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
              ) : (
                p.name
              )}
            </td>

            <td>
              {editId === p._id ? (
                <input
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                />
              ) : (
                `₹${p.price}`
              )}
            </td>

            <td>
              {editId === p._id ? (
                <button
                  className="btn btn-primary"
                  onClick={() => updateProduct(p._id)}
                >
                  Save
                </button>
              ) : (
                <>
                  <button
                    className="btn btn-primary"
                    style={{ marginRight: "5px" }}
                    onClick={() => {
                      setEditId(p._id);
                      setEditName(p.name);
                      setEditPrice(p.price);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => deleteProduct(p._id)}
                  >
                    Delete
                  </button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ViewProducts;
