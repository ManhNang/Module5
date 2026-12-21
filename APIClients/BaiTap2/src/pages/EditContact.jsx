import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ContactForm from "../components/ContactForm";
import { contactService } from "../services/contactService";

function EditContact() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contact, setContact] = useState(null);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const response = await contactService.getById(id);
        setContact({
          name: response.data.name || "",
          email: response.data.email || "",
          phone: response.data.phone || "",
          image: response.data.image || "",
        });
      } catch (error) {
        console.error("Không tìm thấy liên hệ:", error);
        navigate("/");
      }
    };

    fetchContact();
  }, [id, navigate]);

  const handleUpdate = async (updatedData) => {
    try {
      const response = await contactService.update(id, updatedData);
      alert(`Update contact successfully!\nData: ${JSON.stringify(response.data)}`);
      navigate("/");
    } catch (error) {
      console.error("Lỗi khi cập nhật danh bạ:", error);
      alert("Failed to update contact!");
    }
  };

  if (!contact) return <p style={{ padding: "24px" }}>Loading...</p>;

  return (
    <div style={{ padding: "24px" }}>
      <h1>Edit Contact</h1>
      <ContactForm
        initialData={contact}
        imageButtonLabel="Change Image"
        submitLabel="Save"
        onSubmit={handleUpdate}
      />
    </div>
  );
}

export default EditContact;