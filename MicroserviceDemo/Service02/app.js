//PART 1: EXPRESS (FRAMEWORK)
//import express library
const express = require('express')
//declare an express instance (web app)
const app = express()

//PART 2: MONGOOSE (DATABASE)
//import mongoose library
const mongoose = require('mongoose')
//declare database connection string (URI) with database name
const DATABASE_URI = "mongodb://localhost:27017/vocab-builder"
//connect to database
mongoose.connect(DATABASE_URI)
//case 1: connect succeed
.then(() => console.log('Connect to DB succeed !'))
//case 2: connect failed
.catch((err) => console.error('Connect to DB failed !' + err))

//PART 3: PARSER (INPUT - get the input from client's request)
app.use(express.json())

//PART 4: CORS (Very Very Important - Without CORS, frontend can not call API)
//import CORS library
const cors = require('cors')
//option 1: enable CORS for all client (public - short code but unsecured)
//app.use(cors())
//option 2: enable CORS for specific client (private - longer code but more secured)
const corsOptions = {
   //A: only 1 origin (url)
   origin: 'http://localhost:8080', // Allow only this origin
   //B: many origins
   //origin: ['http://localhost:8080', 'https://vocab-client.com'],
   optionsSuccessStatus: 200 // For legacy browser support
};
app.use(cors(corsOptions));

//PART 5: ROUTE (ROUTER)
//import router
const router = require('./api/routes/vocabRoute')
//register router
router(app)

//PART 6: START SERVER
//declare server port (3000: default port in Express/Node)
const PORT = 5678
//listen to port to start server
app.listen(PORT, () => {
   console.log(`Server is running at port ${PORT}`)
})