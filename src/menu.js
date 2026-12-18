export default function loadContent() {
  contentContainer.textContent = ""
}

const contentContainer = document.querySelector("#content")

const menu = (() => {
  const text = document.createElement("h1")
  const container = document.createElement("div")
  text.textContent = "Menu"
  
  container.appendChild(text)
  
  return { container }
})()