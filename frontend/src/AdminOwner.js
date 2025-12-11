import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminOwner.css";

function AdminOwners() {
  const [owners, setOwners] = useState([]);

  // Fetch all owners
  const fetchOwners = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/owner/");
      setOwners(res.data || []);
    } catch (error) {
      console.error("❌ Failed to fetch owners:", error);
    }
  };

  // Update owner status (approve/reject)
  const updateStatus = async (id, status) => {
    try {
      const res = await axios.patch(
        `http://127.0.0.1:8000/api/owner/${id}/update_status/`,
        { is_approved: status }
      );

      console.log("✔ Updated:", res.data);

      // Remove rejected owner immediately from the list
      if (status === false) {
        setOwners((prevOwners) => prevOwners.filter((o) => o.id !== id));
      } else {
        // For approved, update the specific owner in state
        setOwners((prevOwners) =>
          prevOwners.map((o) => (o.id === id ? res.data : o))
        );
      }
    } catch (error) {
      console.error(
        "❌ Failed to update status:",
        error.response?.data || error.message
      );
    }
  };

  useEffect(() => {
    fetchOwners();
  }, []);

  return (
    <div className="admin-container">
      <h2>Owner Management</h2>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Owner</th>
            <th>Email</th>
            <th>Approved</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {owners.length === 0 ? (
            <tr>
              <td colSpan="4">No owners found</td>
            </tr>
          ) : (
            owners.map((o) => (
              <tr key={o.id}>
                <td>{o.username}</td>
                <td>{o.email}</td>
                <td>{o.is_approved ? "Yes" : "No"}</td>
                <td>
                  <button
                    className="approve-btn"
                    onClick={() => updateStatus(o.id, true)}
                  >
                    Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() => updateStatus(o.id, false)}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminOwners;
