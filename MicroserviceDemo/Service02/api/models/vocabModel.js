//import mongoose
const mongoose = require('mongoose')
//declare schema (table structure/design - what's inside table)
const vocabSchema = mongoose.Schema({
   //declare fields (columns) & data type
   //option 1: shorter code but no validation
   // english: String,
   // german: String

   //option 2: longer code but supports validation (recommended)
   english: {
      type: String,
      required: [true, "English word is compulsory"],
      minlength: [3, "Minimum letters is 3"],
      maxlength: [30, "Maximum letters is 30"],
      unique: true, //no duplicate word
   },
   german: {
      type: String,
      required: [true, "German word is compulsory"],
      minlength: [3, "Minimum letters is 3"],
      maxlength: [30, "Maximum letters is 30"],
      unique: true, //no duplicate word
   }
})
//declare model (with collection-table name)
const vocabModel = mongoose.model('vocabs', vocabSchema)
//never forget to export model
module.exports = vocabModel