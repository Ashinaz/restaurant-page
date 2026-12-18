import "./styles.css"
import loadHome from "./home.js"

(() => {
  const button = {
    home: document.querySelector("#home"),
    menu: document.querySelector("#menu"),
    about: document.querySelector("#about"),
  }

  loadHome()
})()