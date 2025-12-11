import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminCustomer.css";

function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [editData, setEditData] = useState(null);

  const fetchCustomers = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/customer/");
      setCustomers(res.data);
    } catch (error) {
      console.error("Failed to fetch customers:", error);
    }
  };

  const deleteCustomer = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/customer/${id}/`);
      fetchCustomers();
    } catch (error) {
      console.error("Failed to delete customer:", error);
    }
  };

  const updateCustomer = async () => {
    try {
      const dataToSend = {
        cust_name: editData.cust_name,
        email: editData.email,
        phone: editData.phone,
        car: editData.car,
        place: editData.place,
        cpass: editData.cpass,
      };

      await axios.patch(
        `http://127.0.0.1:8000/api/customer/${editData.id}/`,
        dataToSend
      );

      setEditData(null);
      fetchCustomers();
    } catch (error) {
      console.error(
        "Failed to update customer:",
        error.response?.data || error
      );
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="admin-container">
      <h2>Customers</h2>

      {editData && (
        <div className="edit-modal">
          <h3>Edit Customer</h3>

          <input
            type="text"
            value={editData.cust_name || ""}
            onChange={(e) =>
              setEditData({ ...editData, cust_name: e.target.value })
            }
            placeholder="Customer Name"
          />

          <input
            type="email"
            value={editData.email || ""}
            onChange={(e) =>
              setEditData({ ...editData, email: e.target.value })
            }
            placeholder="Email"
          />

          <input
            type="text"
            value={editData.phone || ""}
            onChange={(e) =>
              setEditData({ ...editData, phone: e.target.value })
            }
            placeholder="Phone"
          />

          <input
            type="text"
            value={editData.place || ""}
            onChange={(e) =>
              setEditData({ ...editData, place: e.target.value })
            }
            placeholder="Place"
          />

          <input
            type="password"
            value={editData.cpass || ""}
            onChange={(e) =>
              setEditData({ ...editData, cpass: e.target.value })
            }
            placeholder="Confirm Password"
          />

          <input
            type="number"
            value={editData.car || ""}
            onChange={(e) =>
              setEditData({ ...editData, car: e.target.value })
            }
            placeholder="Car ID"
          />

          <div>
            <button onClick={updateCustomer}>Save</button>
            <button onClick={() => setEditData(null)}>Cancel</button>
          </div>
        </div>
      )}

      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Car</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td>{c.cust_name}</td>
              <td>{c.email}</td>
              <td>{c.car}</td>
              <td>{c.phone}</td>
              <td>
                <button onClick={() => setEditData(c)}>Edit</button>
                <button onClick={() => deleteCustomer(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default AdminCustomers;
