import "./styles.css"
import loadHome from "./home.js"

(() => {
  const homeBtn = document.querySelector("#home")
  const menuBtn = document.querySelector("#menu")
  const aboutBtn = document.querySelector("#about")

  homeBtn.addEventListener("click", (e) => {
    e.target.disabled = true
    loadHome()
  })

  loadHome()
})()