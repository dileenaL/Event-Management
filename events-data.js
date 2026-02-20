// ===========================
//  events-data.js
//  Single source of truth for all event data.
//  Included by both event-details.html and event-single.html
// ===========================

const EVENTS = [
  {
    id: 1,
    name: "Robo Race 2026",
    club: "Robotics Club",
    date: "March 15, 2026",
    time: "10:00 AM",
    venue: "Main Auditorium, Block A",
    status: "open",
    seats: { total: 100, filled: 68 },
    banner: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900&auto=format&fit=crop&q=70",
    description: "An exciting robotics competition where teams design and race custom-built robots through a challenging obstacle course. Open to all engineering students. Teams of up to 4 members are allowed. All skill levels welcome — mentors will be available the week before the event.",
    tags: ["Competition", "Engineering", "Team"],
    prizes: "1st: ₹10,000 · 2nd: ₹6,000 · 3rd: ₹3,000",
    contact: "robotics@college.edu",
    fee: "₹200 per team"
  },
  {
    id: 2,
    name: "Web Dev Workshop",
    club: "IEEE Student Branch",
    date: "March 20, 2026",
    time: "2:00 PM",
    venue: "Computer Lab 3, Block C",
    status: "registered",
    seats: { total: 60, filled: 60 },
    banner: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=900&auto=format&fit=crop&q=70",
    description: "A hands-on full-day workshop covering modern web development — React, Node.js, and REST APIs. Bring your laptop and come ready to build. Lunch and refreshments are included. Prior programming knowledge is helpful but not required.",
    tags: ["Workshop", "Web", "Coding"],
    prizes: "Certificate of Participation for all attendees",
    contact: "ieee@college.edu",
    fee: "Free"
  },
  {
    id: 3,
    name: "AI & ML Summit",
    club: "Data Science Club",
    date: "April 2, 2026",
    time: "9:30 AM",
    venue: "Seminar Hall 1",
    status: "upcoming",
    seats: { total: 200, filled: 45 },
    banner: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=900&auto=format&fit=crop&q=70",
    description: "Industry experts discuss the latest in artificial intelligence and machine learning. The summit includes keynote talks, panel discussions, live model demos, and a networking lunch. Students can also showcase their own ML projects in the poster session.",
    tags: ["Summit", "AI", "Networking"],
    prizes: "Best Project Award — ₹15,000",
    contact: "datasci@college.edu",
    fee: "₹100"
  },
  {
    id: 4,
    name: "Cultural Fest — Spectrum",
    club: "Cultural Committee",
    date: "April 10–12, 2026",
    time: "5:00 PM onwards",
    venue: "Open Air Theatre",
    status: "open",
    seats: { total: 500, filled: 310 },
    banner: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&auto=format&fit=crop&q=70",
    description: "Three spectacular days of music, dance, drama, and visual art. Participate in competitions across 12 categories or simply enjoy world-class performances. Open to all students, faculty, and their families. Food stalls and exhibitions throughout.",
    tags: ["Cultural", "Music", "Dance"],
    prizes: "Multiple category prizes — total pool ₹25,000",
    contact: "cultural@college.edu",
    fee: "₹50 entry"
  },
  {
    id: 5,
    name: "Hackathon 36H",
    club: "Coding Club",
    date: "April 18, 2026",
    time: "8:00 AM",
    venue: "Innovation Hub, Block D",
    status: "full",
    seats: { total: 80, filled: 80 },
    banner: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&auto=format&fit=crop&q=70",
    description: "A non-stop 36-hour hackathon where teams of 2–4 build real solutions to real-world problems. Mentors from top tech companies will be on-site throughout. All meals, snacks, and beverages provided. Sleeping area available.",
    tags: ["Hackathon", "36hrs", "Team"],
    prizes: "Total prize pool ₹50,000 across 5 categories",
    contact: "coding@college.edu",
    fee: "₹300 per team"
  },
  {
    id: 6,
    name: "Photography Walk",
    club: "Photography Club",
    date: "April 25, 2026",
    time: "6:00 AM",
    venue: "Campus Ground, Main Gate",
    status: "open",
    seats: { total: 40, filled: 12 },
    banner: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900&auto=format&fit=crop&q=70",
    description: "An early morning photography walk around the campus and surrounding areas. Guided by experienced photographers, you'll learn about composition, lighting, and storytelling through images. Any camera or smartphone is welcome — no experience needed.",
    tags: ["Photography", "Outdoors", "Creative"],
    prizes: "Best Shot published in College Magazine + framed print",
    contact: "photo@college.edu",
    fee: "Free"
  }
];