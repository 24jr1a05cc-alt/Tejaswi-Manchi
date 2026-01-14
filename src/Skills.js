import React from "react"

function Skills() {
  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Skills</h2>
      <ul style={styles.list}>
        <li>HTML5</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>Bootstrap</li>
        <li>React JS</li>
        <li>Git & GitHub</li>
      </ul>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  heading: {
    marginRight: "40px", 
  },
  list: {
    textAlign: "left",
  },
};

export default Skills

