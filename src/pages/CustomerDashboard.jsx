import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API from "../services/api";

function CustomerDashboard() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    API.get("/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const buyProduct = (id) => {
    alert("Product purchased successfully");
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="container mt-4">
      <h2>Customer Dashboard</h2>

      <button className="btn btn-danger mb-3" onClick={logout}>
        Logout
      </button>

      <div className="row">
        {products.map((p) => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div className="card h-100 shadow">
              <img
                src={p.imageUrl}
                className="card-img-top"
                alt={p.name}
                style={{ height: "220px", objectFit: "cover" }}
              />

              <div className="card-body">
                <h5>{p.name}</h5>
                <p>Price: ₹{p.price}</p>
                <p>Stock: {p.quantity}</p>

                <button
                  className="btn btn-success"
                  onClick={() => buyProduct(p.id)}
                  disabled={p.quantity === 0}
                >
                  {p.quantity === 0 ? "Out of Stock" : "Buy"}
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CustomerDashboard;