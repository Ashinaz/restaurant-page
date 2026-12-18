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

const description = (() => {
  const container = document.createElement("div")
  const text = document.createElement("p")
  text.textContent = "This is placeholder text for a made up restaurant of a character from simpsons named 'homer'"

})()

function loadContent() {
  contentContainer.appendChild(title.container)
}