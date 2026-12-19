export default function loadContent() {
  contentContainer.textContent = ""
  contentContainer.appendChild(title.container)
  contentContainer.appendChild(burger.container)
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
  const beefBurgers = [
    "Krusty Burger",
    "Double Krusty Burger",
    "Triple Krusty Burger",
    "Krusty Cheese Burger",
    "Deep Fried Krusty Burger",
    "Double Double Double Double",
    "Triple Double Burger",
  ]
  const otherBurgers = [
    "Krusty Pork Sandwich",
    "Krusty Bacon Cheese Burger",
    "Donut Burger",
    "Krusty Ground Sausage Burger",
    "Fish Sandwich",
    "Meat-Flavoured Sandwich",
    "The Clogger",
    "LGBTQBLT",
    "Whatchamacarcass",
    "Whatchamachicken",
    "The Python Buster",
  ]
  const container = document.createElement("div")
  const header = document.createElement("h2")
  const beefHeader = document.createElement("h3")
  const otherHeader = document.createElement("h3")
  const beefMenu = document.createElement("ul")
  const otherMenu = document.createElement("ul")

  header.textContent = "Burgers"
  beefHeader.textContent = "Beef Burgers"
  otherHeader.textContent = "Other Burgers"

  for (let burger of beefBurgers) {
    const li = document.createElement("li")
    li.textContent = burger
    beefMenu.appendChild(li)
  }

  for (let burger of otherBurgers) {
    const li = document.createElement("li")
    li.textContent = burger
    otherMenu.appendChild(li)
  }

  container.appendChild(header)
  container.appendChild(beefHeader)
  container.appendChild(beefMenu)
  container.appendChild(otherHeader)
  container.appendChild(otherMenu)

  return { container }
})()