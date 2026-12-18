export default function loadContent() {
  contentContainer.textContent = ""
  contentContainer.appendChild(title.container)
}

const contentContainer = document.querySelector("#content")

const title = (() => {
  const text = document.createElement("h1")
  const container = document.createElement("div")
  text.textContent = "Krusty Burger Menu"
  
  container.appendChild(text)
  
  return { container }
})()