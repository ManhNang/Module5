import { useNavigate } from "react-router-dom";
import ContactForm from "../components/ContactForm";
import { contactService } from "../services/contactService";

function AddContact() {
  const navigate = useNavigate();

  const handleCreate = async (contactData) => {
    try {
      const response = await contactService.create(contactData);
      alert(`Create contact successfully!\nData: ${JSON.stringify(response.data)}`);
      navigate("/");
    } catch (error) {
      console.error("Lỗi khi tạo danh bạ:", error);
      alert("Failed to create contact!");
    }
  };

  return (
    <div style={{ padding: "24px" }}>
      <h1>Add Contact</h1>
      <ContactForm
        imageButtonLabel="Add image"
        submitLabel="Add"
        onSubmit={handleCreate}
      />
    </div>
  );
}

export default AddContact;