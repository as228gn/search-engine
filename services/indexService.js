import fs from "fs"
import path from "path"

const wordToId = new Map()
const index = new Map()

/**
 * Returns a unique numeric ID for a given word.
 *
 * @param {string} word - The word to get or assign an ID for.
 * @returns {number} The unique ID associated with the word.
 */
export function getIdForWord(word) {
  word = word.toLowerCase()
  if (wordToId.has(word)) return wordToId.get(word)
  const id = wordToId.size
  wordToId.set(word, id)
  return id
}

/**
 * Builds a word index from text files in a directory structure.
 *
 * @param {string} basePath - The path to the base directory containing category subdirectories.
 *
 */
export function buildIndex(basePath) {
  const categories = fs.readdirSync(basePath, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name)

  for (const category of categories) {
    const files = fs.readdirSync(path.join(basePath, category))
    for (const file of files) {
      const pageName = `${category}/${path.parse(file).name}`
      const content = fs.readFileSync(path.join(basePath, category, file), "utf-8")

      const words = content.toLowerCase().match(/\b\w+\b/g)
      if (!words) continue

      // Count the frequency of each word in this file
      const freqMap = {}
      for (const word of words) {
        freqMap[word] = (freqMap[word] || 0) + 1
      }

      // Add each word and its frequency to the global index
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
