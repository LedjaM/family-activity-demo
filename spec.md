# Family Activity Finder — Spec

## Requirements

Parents enter a few details and receive 5 weekend activity recommendations tailored to their family.

**Inputs**
- City
- Kids' ages (comma-separated)
- When they're free (e.g. "Saturday afternoon")
- Max drive distance (miles)
- Any preferences (optional)

**Output**
- 5 activity recommendations, each with:
  - Bold title + emoji
  - 2–4 sentences describing the activity and why it fits the family

---

## Tech Stack

| Layer | Choice |
|---|---|
| Frontend | React (Vite) |
| Backend | Node.js + Express |
| AI | Claude API (`claude-sonnet-4-6`) with web search tool |
| Styling | Plain CSS (no framework) |

---

## Design Guidelines

- Single-page app — form on the left, results on the right (stacked on mobile)
- Clean, friendly aesthetic: white cards, soft shadow, readable font
- Show a loading state while Claude is thinking
- Display source citations below each recommendation (from web search)
- No login, no database — stateless and simple

---

## Milestones

### Milestone 1 — UI with Dummy Data

**Goal:** Get the full UI working end-to-end before touching the API.

- React form with all 5 input fields
- Submit sends inputs to Express, which returns hardcoded dummy recommendations
- Frontend renders the 5 recommendation cards (bold title, emoji, description)
- Basic loading state
- Basic responsive layout

**Done when:** The form submits, a spinner appears, and 5 dummy cards render correctly.

---

### Milestone 2 — Connect to Claude API with Web Search

**Goal:** Replace dummy data with real Claude-powered recommendations.

- Express calls Claude `claude-sonnet-4-6` via the Anthropic SDK
- Web search tool enabled (`web_search_20250305`) with `user_location` set from the city input and `max_uses: 5`
- System prompt instructs Claude to return exactly 5 activities, each with a bold title, emoji, and 2–4 sentences
- Citations from web search results displayed under each card
- `ANTHROPIC_API_KEY` loaded from `.env`

**Key API config:**
```json
{
  "type": "web_search_20250305",
  "name": "web_search",
  "max_uses": 5,
  "user_location": {
    "type": "approximate",
    "city": "<from input>",
    "country": "US"
  }
}
```

**Done when:** Real family inputs return 5 grounded, location-relevant activity recommendations with citations.

---

### Milestone 3 — Polish

**Goal:** Make it feel finished.

- Error handling (API failures, empty results)
- "Search again" button to reset the form
- Refine the system prompt based on real test results
- Basic input validation (required fields, numeric miles)
