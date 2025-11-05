//import model
const vocabModel = require('../models/vocabModel')

//implement API (business logic)
//Note: must use "async...await" for asynchronous programming
const viewAllVocabs = async (req, res) => {
   //Note: always use try...catch for error handling
   try {
      //get vocab data and save to an array
      const vocabs = await vocabModel.find({})
      //return array as JSON format with status code 200 (OK)
      res.status(200).json(vocabs)
   } catch (err) {
      console.error(err)
   }
}

const createNewVocab = async (req, res) => {
   try {
      const vocab = req.body
      await vocabModel.create(vocab)
      res.status(201).json(vocab)
   } catch (err) {
      console.error(err)
   }
}

const updateVocab = async (req, res) => {
   try {
      const id = req.params.id
      const vocab = req.body
      await vocabModel.findByIdAndUpdate(id, vocab)
      res.json({ 'message' : 'update succeed !'})
   } catch (err) {
      console.error(err)
   }
}

const deleteVocabById = async (req, res) => {
   try {
      const id = req.params.id
      await vocabModel.findByIdAndDelete(id)
      res.json({ 'message': 'delete succeed !' })
   } catch (err) {
      console.error(err)
   }
}

//export API at last
module.exports = {
   viewAllVocabs,
   createNewVocab,
   updateVocab,
   deleteVocabById
}