import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import Anthropic from '@anthropic-ai/sdk'

const app = express()
app.use(cors())
app.use(express.json())

const anthropic = new Anthropic()

const SYSTEM_PROMPT = `You are a helpful family activity planner. When given details about a family, search the web for real, current activities and events happening near them. Return exactly 5 recommendations.

Format each recommendation exactly like this:

**[emoji] [Activity Title]**
[2–4 sentences describing the activity, why it suits this family, practical details like cost or hours, and where it is.]
Source: [source title] — [url]

Rules:
- Use web search to find real, specific activities — not generic suggestions.
- Tailor results to the kids' ages. A 3-year-old and a 14-year-old need very different activities.
- Only recommend activities within the stated driving distance.
- Respect availability (e.g. "Saturday afternoon" — don't suggest something only open on weekdays).
- If the family has preferences, prioritize them but still return 5 total recommendations.
- Be specific: include names of real venues, parks, museums, or events.
- Keep each description concise and friendly.`

function buildUserMessage(city, kidsAges, availability, miles, preferences) {
  return `Find 5 family activity recommendations for the following family:

- City: ${city}
- Kids' ages: ${kidsAges}
- Available: ${availability}
- Max driving distance: ${miles} miles
- Preferences: ${preferences || 'None'}

Search for real, current activities near ${city} that fit this family.`
}

function parseRecommendations(text) {
  // Split the text on lines that start a new recommendation block (**emoji title**)
  const blocks = text.split(/\n(?=\*\*)/).filter(b => b.trim().startsWith('**'))

  return blocks.slice(0, 5).map(block => {
    const lines = block.trim().split('\n').filter(l => l.trim())

    // First line is the title: **emoji Activity Title**
    const rawTitle = lines[0].replace(/\*\*/g, '').trim()
    const spaceIdx = rawTitle.indexOf(' ')
    const emoji = spaceIdx > 0 ? rawTitle.slice(0, spaceIdx) : '🎯'
    const title = spaceIdx > 0 ? rawTitle.slice(spaceIdx + 1) : rawTitle

    // Find the Source: line (may use em dash — or en dash –)
    const sourceIdx = lines.findIndex(l => l.startsWith('Source:'))
    const sourceMatch = sourceIdx >= 0
      ? lines[sourceIdx].match(/^Source:\s+(.+?)\s+[—–-]\s+(.+)$/)
      : null

    // Description is everything between the title and the source line
    const description = lines
      .slice(1, sourceIdx >= 0 ? sourceIdx : undefined)
      .join(' ')
      .trim()

    return {
      emoji,
      title,
      description,
      source: sourceMatch
        ? { title: sourceMatch[1].trim(), url: sourceMatch[2].trim() }
        : null
    }
  })
}

app.post('/api/activities', async (req, res) => {
  const { city, kidsAges, availability, miles, preferences } = req.body

  try {
    // web_search_20250305 is a server-side tool: Anthropic runs the searches internally
    // and returns the final synthesized response in a single API call.
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      tools: [
        {
          type: 'web_search_20250305',
          name: 'web_search',
          max_uses: 5,
          user_location: { type: 'approximate', city, country: 'US' }
        }
      ],
      messages: [
        { role: 'user', content: buildUserMessage(city, kidsAges, availability, miles, preferences) }
      ]
    })

    // The response content is a mix of tool_use, web_search_tool_result, and text blocks.
    // We extract only the text blocks — the last one is Claude's synthesized final answer.
    const textBlocks = response.content.filter(b => b.type === 'text')
    const finalText = textBlocks.map(b => b.text).join('\n')

    console.log('Claude response stop_reason:', response.stop_reason)
    console.log('Content block types:', response.content.map(b => b.type).join(', '))

    const recommendations = parseRecommendations(finalText)
    res.json({ recommendations })
  } catch (error) {
    const apiMessage = error?.error?.error?.message || error?.message || 'Unknown error'
    console.error('Claude API error:', apiMessage)
    res.status(500).json({ error: apiMessage })
  }
})

app.listen(3001, () => {
  console.log('Server running on http://localhost:3001')
})
