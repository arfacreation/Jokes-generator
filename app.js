let show = document.getElementById("show")
async function joke() {
  let fet = await fetch("https://dummyjson.com/c/ba4a-e1c0-4cb1-9edc")
  let data = await fet.json()
  let random = Math.floor(Math.random() * data.jokes.length)
  let realdata = data.jokes[random]

  show.innerHTML = `
    <h3>Joke</h3>
    <p>Setup: ${realdata.setup}</p>
    <p>Punchline: ${realdata.punchline}</p>
  `;
  
}
