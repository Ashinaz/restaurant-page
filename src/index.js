import "./styles.css"
import loadHome from "./home.js"
import loadMenu from "./menu.js"

(() => {
  const homeBtn = document.querySelector("#home")
  const menuBtn = document.querySelector("#menu")
  const aboutBtn = document.querySelector("#about")

  homeBtn.addEventListener("click", (e) => {
    e.target.disabled = true
    loadHome()
  })

  menuBtn.addEventListener("click", (e) => {
    e.target.disabled = true
    loadMenu()
  })

  aboutBtn.addEventListener("click", (e) => {
    e.target.disabled = true
  })

  loadHome()
})()