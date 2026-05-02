# Milestone 1 — Todo ✅

## Setup
- [x] Scaffold Vite + React app (`client/`)
- [x] Scaffold Express app (`server/`)
- [x] Install dependencies (`cors`, `express`, `react`, `vite`)
- [x] Confirm both dev servers run (React on :5173, Express on :3001)

## Express
- [x] Create `POST /api/activities` route
- [x] Accept `{ city, kidsAges, availability, miles, preferences }` from request body
- [x] Return 5 hardcoded dummy recommendations (matching the real response shape)

## React — Form
- [x] Build `ActivityForm` component with all 5 fields: city, kids' ages, availability, miles, preferences
- [x] Wire up form state
- [x] Call `POST /api/activities` on submit
- [x] Show loading state while waiting for response

## React — Results
- [x] Build `RecommendationCard` component (emoji, bold title, description)
- [x] Render 5 cards from API response
- [x] Hide results until a search has been made

## Layout & Styling
- [x] Two-column layout: form left, results right
- [x] Stack to single column on narrow screens
- [x] Style the form (inputs, button)
- [x] Style the recommendation cards (white card, soft shadow)

## Done When
- [x] Form submits → spinner appears → 5 dummy cards render correctly

---

# Milestone 2 — Todo

## Setup
- [ ] Install Anthropic SDK in `server/` (`npm install @anthropic-ai/sdk`)
- [ ] Create `.env` file in `server/` with `ANTHROPIC_API_KEY=your-key-here`
- [ ] Install `dotenv` and load it at the top of `server/index.js`

## Express — Claude Integration
- [ ] Replace dummy data in `POST /api/activities` with a real Claude API call
- [ ] Build the user message by filling in the template from `prompt.md` with the request body fields
- [ ] Add the system prompt from `prompt.md` to the API call
- [ ] Enable the web search tool (`web_search_20250305`) with `max_uses: 5`
- [ ] Pass `user_location` (city from input) to the web search tool
- [ ] Parse Claude's response and return it as `{ recommendations }` JSON

## React — Citations
- [ ] Update `RecommendationCard` to display the source citation link when present
- [ ] Style the citation link (small, muted, links to source URL)

## Done When
- [ ] Real family inputs return 5 grounded, location-relevant recommendations
- [ ] Each card shows a source citation from web search results
