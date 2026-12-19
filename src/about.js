export default function loadContent() {
  contentContainer.textContent = ""
  contentContainer.appendChild(history.container)
}

const contentContainer = document.querySelector("#content")

const history = (() => {
  const historyText = `
    Krusty Burger was founded by Krusty the Clown, star of The Krusty the Clown Show.
    During the Summer of 1984, Krusty Burger launched a promotion that gave free burgers to those who pick Olympic Events won by the United States on their game cards. The games involved in the promotion were games that were traditionally won by the Russians. Unfortunately for Krusty, the Russians boycott the Olympics, and the United States won almost every event, costing him $44 million. He then vows on camera to spit on every fiftieth burger as a result of his loss (with Homer in particular "liking those odds" when hearing this).
  `
  const header = document.createElement("h2")
  const text = document.createElement("p")
  const container = document.createElement("div")

  text.textContent = historyText
  header.textContent = "History"

  container.appendChild(header)
  container.appendChild(text)

  return { container }

})()