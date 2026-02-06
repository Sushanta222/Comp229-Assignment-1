import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main style={{ padding: "16px" }}>
      <h1>Welcome to My Portfolio</h1>

      <p>
        Hi! I’m <b>Your Full Name</b>. This website shows my projects, skills,
        and the services I offer.
      </p>

      <h2>My Mission</h2>
      <p>
        My mission is to build clean, user-friendly, and reliable web
        applications while continuously improving my skills and learning new
        technologies.
      </p>

      <Link to="/about">
        <button style={{ padding: "10px 14px", cursor: "pointer" }}>
          Learn More About Me
        </button>
      </Link>
    </main>
  );
}
