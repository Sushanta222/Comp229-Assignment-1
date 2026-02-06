import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.jpg";

export default function Projects() {
  const projects = [
    {
      title: "Project 1 - Portfolio Website",
      image: project1,
      description:
        "A responsive portfolio website built with React, including multiple pages and routing.",
    },
    {
      title: "Project 2 - JavaScript Form Validation",
      image: project2,
      description:
        "A web form that validates user inputs using JavaScript and improves user experience with clear feedback.",
    },
    {
      title: "Project 3 - Database / SQL Practice",
      image: project3,
      description:
        "A database project using SQL queries to create, update, and retrieve data from tables.",
    },
  ];

  return (
    <main style={{ padding: "16px" }}>
      <h1>Projects</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "16px",
          marginTop: "16px",
        }}
      >
        {projects.map((p) => (
          <section
            key={p.title}
            style={{
              border: "1px solid #444",
              borderRadius: "12px",
              padding: "12px",
            }}
          >
            <img
              src={p.image}
              alt={p.title}
              style={{
                width: "100%",
                height: "160px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />
            <h3 style={{ marginTop: "10px" }}>{p.title}</h3>
            <p>{p.description}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
