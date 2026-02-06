import myPhoto from "../assets/My photo.png";

export default function About() {
  return (
    <main style={{ padding: "16px" }}>
      <h1>About Me</h1>

      <h2>YOUR LEGAL NAME HERE</h2>

      <img
        src={myPhoto}
        alt="My profile"
        style={{
          width: "220px",
          height: "220px",
          objectFit: "cover",
          borderRadius: "12px",
          border: "1px solid #444",
          marginTop: "10px",
        }}
      />

      <p style={{ marginTop: "14px", maxWidth: "700px" }}>
        Write a short paragraph about yourself here. Include your program
        (Software Engineering / Web Development), what you enjoy building, and
        what skills you are learning.
      </p>

      <p style={{ marginTop: "12px" }}>
        <a href="/resume.pdf" target="_blank" rel="noreferrer">
          View My Resume (PDF)
        </a>
      </p>
    </main>
  );
}
