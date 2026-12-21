import { useState, useEffect, useRef } from "react";
import { contactService } from "../services/contactService";

const INITIAL_STATE = {
  name: "",
  email: "",
  phone: "",
  image: "",
};

function ContactForm({
  initialData = INITIAL_STATE,
  imageButtonLabel = "Add image",
  submitLabel = "Add",
  onSubmit,
}) {
  const [formData, setFormData] = useState(initialData);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setFormData(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    try {
      setUploading(true);
      const imageUrl = await contactService.uploadImage(selectedFile);
      setFormData((prev) => ({ ...prev, image: imageUrl }));
    } catch (error) {
      console.error("Lỗi upload ảnh:", error);
      alert("Upload ảnh thất bại! Vui lòng thử lại.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert("Vui lòng nhập tên liên hệ!");
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "420px" }}>
      {/* Khu vực hiển thị & chọn ảnh */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
        <img
          src={formData.image || "https://via.placeholder.com/80?text=Avatar"}
          alt="Contact avatar"
          style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover", border: "1px solid #ccc" }}
        />
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current.click()}
            style={{ padding: "8px 14px", cursor: "pointer" }}
          >
            {uploading ? "Uploading..." : imageButtonLabel}
          </button>
        </div>
      </div>

      {/* Name */}
      <div style={{ marginBottom: "12px" }}>
        <label htmlFor="name" style={{ display: "block", marginBottom: "4px" }}>
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px" }}
        />
      </div>

      {/* Email */}
      <div style={{ marginBottom: "12px" }}>
        <label htmlFor="email" style={{ display: "block", marginBottom: "4px" }}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px" }}
        />
      </div>

      {/* Phone */}
      <div style={{ marginBottom: "16px" }}>
        <label htmlFor="phone" style={{ display: "block", marginBottom: "4px" }}>
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="text"
          value={formData.phone}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px" }}
        />
      </div>

      <button
        type="submit"
        disabled={uploading}
        style={{ padding: "8px 20px", background: "#28a745", color: "#fff", border: "none", cursor: "pointer" }}
      >
        {submitLabel}
      </button>
    </form>
  );
}

export default ContactForm;