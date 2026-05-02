import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

const DUMMY_RECOMMENDATIONS = [
  {
    title: "Discovery Children's Museum",
    emoji: "🔬",
    description: "Three floors of hands-on science exhibits make this a perfect Saturday pick for mixed-age groups. Kids aged 5–12 will love the water play area, engineering challenges, and live science demonstrations held at 1pm and 3pm. Admission is $18 per person and the museum is open until 5pm on weekends.",
    location: "Downtown Science District",
    distance: "3.2 miles"
  },
  {
    title: "Riverside Family Bike Trail",
    emoji: "🚴",
    description: "A flat, paved 6-mile loop along the river with rest stops, water fountains, and a playground at the halfway point. The trail suits kids of all ages — even younger riders on training wheels can manage the gentle terrain. Bike rentals are available at the trailhead for $12/hour.",
    location: "Riverside Park",
    distance: "4.8 miles"
  },
  {
    title: "Saturday Farmers Market & Kids' Zone",
    emoji: "🥦",
    description: "The weekend farmers market runs every Saturday from 8am to 1pm and features a dedicated kids' zone with free craft activities, face painting, and a petting zoo from 9am–noon. It's a great way to spend a Saturday morning — kids can pick out their own snacks while exploring over 80 local vendors. Free admission.",
    location: "City Center Plaza",
    distance: "1.9 miles"
  },
  {
    title: "Trampoline Park Open Jump",
    emoji: "🤸",
    description: "Weekend open jump sessions run from 10am to 6pm, giving kids a high-energy outlet that works equally well for 5-year-olds and teenagers. The park features foam pits, dodgeball courts, and a dedicated toddler zone. Tickets are $18 for 90 minutes; grip socks ($3) are required.",
    location: "AirZone Fun Center",
    distance: "7.1 miles"
  },
  {
    title: "Nature Center Wildlife Walk",
    emoji: "🦉",
    description: "Guided 45-minute wildlife walks depart every Saturday at 11am and 2pm, led by naturalist educators who tailor the experience to the group's ages. Kids get to spot local birds, turtles, and native plants along a shaded half-mile trail. Admission is $8 for adults and free for kids under 12.",
    location: "Meadow Nature Center",
    distance: "12.4 miles"
  }
]

app.post('/api/activities', (req, res) => {
  // Simulate API latency so the loading spinner is visible
  setTimeout(() => {
    res.json({ recommendations: DUMMY_RECOMMENDATIONS })
  }, 1200)
})

app.listen(3001, () => {
  console.log('Server running on http://localhost:3001')
})
