require('dotenv').config() // Load environment variables from a .env file

const express = require('express') // Import the express module

const app = express() // Create an instance of an Express application

const port = 5000 // Define the port number

const githubdata = {
  "name": "Anubhav Raj",
  "age": 21,
  "skills": [
    "C",
    "C++",
    "Python",
    "JavaScript",
    "DSA",
    "React",
    "Supabase",
    "Clerk Auth"
  ],
  "education": {
    "college": "JIS College of Engineering",
    "degree": "B.Tech",
    "semester": 5,
    "ygpa": 8.8
  },
  "projects": [
    {
      "title": "Job Portal Website",
      "tech_stack": ["React", "ShadCN", "Clerk", "Supabase"],
      "status": "In Progress"
    },
    {
      "title": "Chatify Clone",
      "tech_stack": ["React", "Firebase", "TailwindCSS"],
      "github": "https://github.com/burakorkmez/chatify"
    }
  ],
  "goals": {
    "short_term": [
      "Prepare for TCS NQT",
      "Become job ready",
      "Improve DSA problem-solving"
    ],
    "long_term": [
      "Become a full stack developer",
      "Get internship in good company"
    ]
  }
}


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/Linkedin', (req, res) => {
  res.send('This is my Linkedin profile page.')
})

app.get('/login',(req, res) => {
  res.send('<h1>This is the login page.</h1>')
})

app.get('/github', (req, res) => {
  res.json(githubdata)
})


app.get('/sum', (req, res) => {
  const a = Number(req.query.a)
  const b = Number(req.query.b)
  const sum = a + b

  res.json({ sum })
})


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
