import React from "react"

function Home() {
  return (
    <div style={styles.home}>
      <ul>
      <h2>Hello</h2>
      <h1>I'm Tejaswi Manchi</h1>
      <p>B.Tech CSE Student | Frontend Development learner</p>
      </ul>
    </div>
  )
}

const styles = {
  home: {
    display: "flex",
    flexDirection: "column", 
    alignItems: "center",       
    textAlign: "left",
    color: "white",
  }
}

export default Home

