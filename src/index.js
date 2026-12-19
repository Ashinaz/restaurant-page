import "./styles.css"
import loadHome from "./home.js"
import loadMenu from "./menu.js"
import loadAbout from "./about.js"

(() => {
  const homeBtn = document.querySelector("#home")
  const menuBtn = document.querySelector("#menu")
  const aboutBtn = document.querySelector("#about")

  homeBtn.addEventListener("click", (e) => {
    e.target.disabled = true
    menuBtn.disabled = false
    aboutBtn.disabled = false
    loadHome()
  })

  menuBtn.addEventListener("click", (e) => {
    e.target.disabled = true
    homeBtn.disabled = false
    aboutBtn.disabled = false
    loadMenu()
  })

  aboutBtn.addEventListener("click", (e) => {
    e.target.disabled = true
    homeBtn.disabled = false
    menuBtn.disabled = false
    loadAbout()
  })

  homeBtn.disabled = true
  loadHome()
})()