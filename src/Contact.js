import React from 'react'

function Contact() {
  return (
    <div style={styles.contact}>
      <ul>
      <h1>Contact Me</h1>
      <h2>Let's work together</h2>
      <p>Email:24jr1a05cc@gmail.com</p>
      <p>Linkedin | GitHub</p>
      </ul>
      </div>
  )
}
const styles = {
  contact: {
    display:"flex",
    flexDirection:"column",
    alignItems:"center",

  }
}

export default Contact