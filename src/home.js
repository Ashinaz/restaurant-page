export default function loadContent() {
  contentContainer.textContent = ""
  contentContainer.appendChild(title.container)
  contentContainer.appendChild(description.container)
  contentContainer.appendChild(schedule.container)
  contentContainer.appendChild(location.container)
  menuBtn.disable = false
  aboutBtn.disable = false
}

const contentContainer = document.querySelector("#content")
const menuBtn = document.querySelector("#menu")
const aboutBtn = document.querySelector("#about")

const title = (() => {
  const container = document.createElement("div")
  const text = document.createElement("h1")
  text.textContent = "Homer's Homeraunt"
  container.appendChild(text)
  container.classList.toggle("title")
  
  return {container}
})()

const description = (() => {
  const container = document.createElement("div")
  const text = document.createElement("p")
  const headerText = document.createElement("h2")
  text.textContent = "This is placeholder text for a made up restaurant of a character from simpsons named 'homer'"
  headerText.textContent = "The Home"
  container.appendChild(text)
  container.appendChild(headerText)
  container.classList.toggle("description")

  return {container}
})()

const schedule = (() => {
  const hours = `
  Sunday: 8am - 8pm
  Monday: 6am - 6pm
  Tuesday: 6am - 6pm
  Wednesday: 6am - 6pm
  Thursday: 6am - 10pm
  Friday: 6am - 10pm
  Saturday: 8am - 10pm`
  const header = document.createElement("h2")
  const text = document.createElement("p")
  const container = document.createElement("div")
  header.textContent = "hours"
  text.textContent = hours
  container.classList.toggle("hours")

  container.appendChild(header)
  container.appendChild(text)

  return {container}
}
)()

const location = (() => {
  const header = document.createElement("h2")
  const text = document.createElement("p")
  const container = document.createElement("div")
  header.textContent = "location"
  text.textContent = "742 Evergreen Terrace, Springfield"
  container.classList.toggle("location")

  container.appendChild(header)
  container.appendChild(text)

  return {container}
})()