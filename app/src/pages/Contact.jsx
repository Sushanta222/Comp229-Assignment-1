import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Capture the form data (for assignment proof)
    console.log("Contact Form Data:", form);

    // Optional: store it so you can show it later
    localStorage.setItem("contactFormData", JSON.stringify(form));

    // Redirect to Home page
    navigate("/");
  }

  return (
    <main style={{ padding: "16px" }}>
      <h1>Contact Me</h1>

      {/* Contact details */}
      <section style={{ marginTop: "10px" }}>
        <p>
          <b>Email:</b> sushantarajbhandri@gmail.com
        </p>
        <p>
          <b>Phone:</b> +1 (416) 564-3992
        </p>
        <p>
          <b>Location:</b> Toronto, ON, Canada
        </p>
      </section>

      {/* Contact form */}
      <section style={{ marginTop: "20px", maxWidth: "520px" }}>
        <h2>Send a Message</h2>

        <form onSubmit={handleSubmit} style={{ marginTop: "10px" }}>
          <label>
            Full Name
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
              style={{ display: "block", width: "100%", padding: "8px", marginTop: "6px" }}
            />
          </label>

          <label style={{ display: "block", marginTop: "12px" }}>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              style={{ display: "block", width: "100%", padding: "8px", marginTop: "6px" }}
            />
          </label>

          <label style={{ display: "block", marginTop: "12px" }}>
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows="4"
              style={{ display: "block", width: "100%", padding: "8px", marginTop: "6px" }}
            />
          </label>

          <button
            type="submit"
            style={{ marginTop: "14px", padding: "10px 14px", cursor: "pointer" }}
          >
            Submit
          </button>
        </form>

        <p style={{ marginTop: "10px", fontSize: "14px" }}>
          After submit, the form data is saved in <b>localStorage</b> and you will be redirected to
          the Home page.
        </p>
      </section>
    </main>
  );
}
