import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { contactService } from "../services/contactService";

function ContactList() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setLoading(true);
        const response = await contactService.getAll();
        setContacts(response.data);
      } catch (error) {
        console.error("Lỗi khi tải danh bạ:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  const handleDelete = async (id) => {
    try {
      await contactService.remove(id);
      alert("Delete contact successfully!");
      setContacts((prev) => prev.filter((contact) => contact.id !== id));
    } catch (error) {
      console.error("Lỗi khi xóa danh bạ:", error);
      alert("Delete failed!");
    }
  };

  if (loading) return <p style={{ padding: "24px" }}>Loading...</p>;

  return (
    <div style={{ padding: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Contacts</h1>
        <button
          onClick={() => navigate("/add")}
          style={{ padding: "8px 16px", background: "#28a745", color: "#fff", border: "none", cursor: "pointer" }}
        >
          Add Contact
        </button>
      </div>

      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse", marginTop: "16px" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact.id}>
              <td style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <img
                  src={contact.image || "https://via.placeholder.com/40?text=User"}
                  alt={contact.name}
                  style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover" }}
                />
                <span>{contact.name}</span>
              </td>
              <td>{contact.email}</td>
              <td>{contact.phone}</td>
              <td>
                <button
                  onClick={() => navigate(`/edit/${contact.id}`)}
                  style={{ marginRight: "8px", cursor: "pointer" }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(contact.id)}
                  style={{ cursor: "pointer" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ContactList;