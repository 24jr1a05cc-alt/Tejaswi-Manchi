import React from "react"

function About() {
  return (
    <div style={styles.about}>
      <ul>
      <h1>About Me</h1>
      <h2>Hi, my name is Tejaswi!!</h2>
      <p>
        I am a B.Tech 2nd Year Student with strong interest in React JS.
        I enjoy building modern, interactive, and responsive web
        applications using React and related frontend technologies.
      </p>
      </ul>
    </div>
  );
}

const styles = {
  about: {
    height: "100vh",            
    display: "flex",
    flexDirection: "column",   
    alignItems: "center",        
    textAlign: "left",  
    maxWidth:"700px",
    margin:"0 auto",
    padding:"20px",
    lineHeight:"1.6",  
  },
};

export default About





