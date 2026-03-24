const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
const frontendPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendPath));

app.get('/api/company-profile', (req, res) => {
  res.json({
    name: "KadeshBarnea Services Ltd",
    location: "Misori, Siaya County, Kenya",
    founded: 2026,
    overview: "A growing multi-service company focused on cyber services, branding, cereal trading, and mobile banking.",
    mission: "To empower individuals, institutions, and small businesses with accessible services that promote inclusion and sustainable growth.",
    values: ["Integrity", "Customer Focus", "Professionalism", "Innovation", "Sustainability"],
    services: {
      cyberBranding: [
        "Internet access and computer services",
        "Printing, photocopying, and scanning",
        "Document typing and formatting",
        "Online applications and registration",
        "E-Citizen services",
        "KRA PIN registration and filing",
        "School and government online services",
        "Branding and printing packages",
        "Passport photos and ID photos"
      ],
      agribusiness: [
        "Maize, millet, sorghum, rice (Pishori), and beans",
        "Seed supply and preservation",
        "Bulk and retail cereal sales",
        "Distribution to retailers, schools, and institutions"
      ],
      mobileBanking: [
        "M-Pesa deposits and withdrawals",
        "Equity Bank agency services",
        "KCB agency services",
        "Co-operative Bank services",
        "Airtime and bill payments",
        "Funds transfer and mobile money services"
      ]
    },
    leaders: {
      ceo: "MR Wicklife Omon",
      director: "Patience Lusinde",
      stakeholders: ["Abraham Mulongo", "Evans Omon", "Erick Amadi", "Peter Audi", "Elsie Livasia", "Doris Tambata", "Mercy Migaya", "Tonny Moses"]
    },
    audience: ["Individuals", "Institutions", "Small Businesses", "Investors and Entrepreneurs"],
    principles: ["Customer First", "Trust and Reputation", "Quality Service", "Professional Excellence", "Accountability", "Innovation and Growth", "Ethical Conduct"]
  });
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Name, email, and message are required.' });
  }
  // In a real app you would persist or send this message.
  console.log('Contact form', { name, email, message });
  return res.json({ success: true, message: 'Thank you! Your message has been received.' });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

const server = app.listen(PORT, () => {
  console.log(`KadeshBarnea website server running on http://localhost:${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is in use. Please stop the process using this port or set PORT to another number.`);
  } else {
    console.error('Server error', err);
  }
  process.exit(1);
});
