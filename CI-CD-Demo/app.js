const express = require('express')
const app = express()

app.get('/', (req, res) => {
   res.send('<h1>CI-CD Demo with Github Workflows & Render</h1>')
})

const port = process.env.PORT || 3000
app.listen(port, () => {
   console.log('Server is running at port ' + port)
})