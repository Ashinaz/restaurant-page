const contentContainer = document.querySelector("#content")

const title = (() => {
  const titleContainer = document.createElement("div")
  const titleText = document.createElement("h1")
  
  titleContainer.appendChild(titleText)
  
  return {titleContainer}
})()