export default loadContent

const contentContainer = document.querySelector("#content")

const title = (() => {
  const container = document.createElement("div")
  const text = document.createElement("h1")
  text.textContent = "Homer's Homeraunt"
  container.appendChild(text)
  container.classList.toggle("titleContainer")
  
  return {container}
})()

function loadContent() {
  contentContainer.appendChild(title.container)
}