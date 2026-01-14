import React from "react"

function Project() {
  return (
    <div style={styles.projects}>
      <h2 style={styles.heading}>Projects</h2>
      <ul>
        <li>Shopping-cart web application</li>
        <li>Weather app using React</li>
        <li>Student portfolio website</li>
      </ul>
    </div>
  );
}

const styles = {
  projects: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  heading: { 
    alignSelf: "flex-start",   
    marginLeft: "650px",       
  },
};

export default Project
