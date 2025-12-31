import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import AddProduct from "./Addproduct";
import ViewProducts from "./ViewProducts";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("view");
  const navigate = useNavigate();

  const logout = async () => {
    await API.post("/user/logout");
    navigate("/");
  };

  return (
    <div className="dashboard">
      
      <div className="dashboard-header">
        <h2>Dashboard</h2>

        <div>
          <button
            className="btn btn-primary"
            onClick={() => setActiveTab("add")}
            style={{ marginRight: "8px" }}
          >
            Add Product
          </button>

          <button
            className="btn btn-primary"
            onClick={() => setActiveTab("view")}
            style={{ marginRight: "8px" }}
          >
            View Products
          </button>

          <button className="btn btn-danger" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      
      {activeTab === "add" && <AddProduct />}
      {activeTab === "view" && <ViewProducts />}
    </div>
  );
}

export default Dashboard;
