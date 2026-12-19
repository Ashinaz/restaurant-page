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

const burger = (() => {
  const container = document.querySelector("div")
  const header = document.querySelector("h2")
  const beefHeader = document.querySelector("h3")
  const otherHeader = document.querySelector("h3")
  const beefMenu = document.querySelector("p")
  const otherMenu = document.querySelector("p")

  header.textContent = "Burgers"
  beefHeader.textContent = "Beef Burgers"
  otherHeader.textContent = "Other Burgers"
})()