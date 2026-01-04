import { wordToId, index } from "../services/indexService.js"

export class SearchController {

  /**
   * Handles a search query and returns the top 5 results with normalized scores.
   *
   * @param {object} req - Express request object.
   * @param {object} res - Express response object.
   */
  searchWord(req, res) {
    const word = req.query.q
    if (!word) return res.status(400).json({ error: "Query missing" })

    const id = wordToId.get(word.toLowerCase())
    if (id === undefined || !index.has(id)) return res.json({ query: word, results: [] })

    const results = index.get(id)
    const maxScore = Math.max(...results.map(r => r.score))

    const topResults = results
      .map(r => ({ page: r.page, score: r.score / maxScore }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)

    res.json({ query: word, results: topResults })
  }
}
