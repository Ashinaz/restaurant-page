export default loadContent

const contentContainer = document.querySelector("#content")

const title = (() => {
  const titleContainer = document.createElement("div")
  const titleText = document.createElement("h1")
  titleText.textContent = "Homer's Homeraunt"
  titleContainer.appendChild(titleText)
  titleContainer.classList.toggle("titleContainer")
  
  return {titleContainer}
})()

function loadContent() {
  contentContainer.appendChild(title.titleContainer)
}