import "./styles.css"
import loadHome from "./home.js"

(() => {
  const homeBtn = document.querySelector("#home")
  const menuBtn = document.querySelector("#menu")
  const aboutBtn = document.querySelector("#about")


  loadHome()
})()