export default function Services() {
  const services = [
    {
      title: "Web Development",
      description:
        "Building responsive websites using HTML, CSS, JavaScript, and React.",
    },
    {
      title: "Front-End UI Design",
      description:
        "Creating clean layouts, navigation, and user-friendly interfaces.",
    },
    {
      title: "Programming & Problem Solving",
      description:
        "Writing and debugging code, working with logic, and improving performance.",
    },
    {
      title: "Database / SQL Support",
      description:
        "Writing SQL queries and working with tables, relationships, and data management.",
    },
  ];

  return (
    <main style={{ padding: "16px" }}>
      <h1>Services</h1>
      <p>Here are the services I can offer:</p>

      <ul style={{ marginTop: "12px", lineHeight: "1.8" }}>
        {services.map((s) => (
          <li key={s.title}>
            <b>{s.title}:</b> {s.description}
          </li>
        ))}
      </ul>
    </main>
  );
}
