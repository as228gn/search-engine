import fs from "fs"
import path from "path"

const wordToId = new Map()
const index = new Map()

export function getIdForWord(word) {
  word = word.toLowerCase()
  if (wordToId.has(word)) return wordToId.get(word)
  const id = wordToId.size
  wordToId.set(word, id)
  return id
}

export function buildIndex(basePath) {
  const categories = fs.readdirSync(basePath, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name)

  for (const category of categories) {
    const files = fs.readdirSync(path.join(basePath, category))
    for (const file of files) {
      const pageName = `${category}/${path.parse(file).name}`
      const content = fs.readFileSync(path.join(basePath, category, file), "utf-8")

      // Dela innehållet i ord och räkna frekvens
      const words = content.toLowerCase().match(/\b\w+\b/g)
      if (!words) continue

      const freqMap = {}
      for (const word of words) {
        freqMap[word] = (freqMap[word] || 0) + 1
      }

      // Lägg in i index
      for (const [word, freq] of Object.entries(freqMap)) {
        const id = getIdForWord(word)
        if (!index.has(id)) index.set(id, [])
        index.get(id).push({ page: pageName, score: freq })
      }
    }
  }

  console.log(`Index built with ${wordToId.size} unique words`)
}

export { wordToId, index }
