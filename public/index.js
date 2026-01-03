const form = document.getElementById("searchForm")
const searchInput = document.getElementById("searchInput")
const resultsList = document.getElementById("results")

form.addEventListener("submit", async (e) => {
  e.preventDefault()
  const query = searchInput.value.trim()
  if (!query) return

  try {
    const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
    const data = await res.json()

    resultsList.innerHTML = ""

    if (data.results.length === 0) {
      resultsList.innerHTML = "<li>Inga resultat</li>"
      return
    }

    data.results.forEach((item, i) => {
      const pageName = item.page.includes("/") ? item.page.split("/")[1] : item.page

      const li = document.createElement("li")
      li.textContent = `${i + 1}. ${pageName} (score: ${item.score.toFixed(2)})`
      resultsList.appendChild(li)
    })

  } catch (err) {
    console.error(err)
    resultsList.innerHTML = "<li>Ett fel uppstod</li>"
  }
})
