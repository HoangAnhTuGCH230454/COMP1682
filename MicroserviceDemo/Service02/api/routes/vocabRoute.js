//import controller
const vocabController = require('../controllers/vocabController')

//declare router (route)
const vocabRoute = (app) => {
   //declare API endpoints + methods

   //CRUD API
   //group 1: all API without parameter "id"
   app.route('/api/vocabs')
      .get(vocabController.viewAllVocabs)
      .post(vocabController.createNewVocab)
      // .delete(vocabController.deleteAllVocabs)

   //group 2: all API with parameter "id"
   app.route('/api/vocabs/:id')
   //    .get(vocabController.viewVocabById)
         .put(vocabController.updateVocab)
         .delete(vocabController.deleteVocabById)

   //Extra API
   // app.route('/api/vocabs/:name')
   //    .get(vocabController.searchVocabByName)

   // app.route('/api/vocab/sortAsc')
   //    .get(vocabController.sortVocabAscending)

   // app.route('/api/vocab/sortDesc')
   //    .get(vocabController.sortVocabDescending)
}

//export router
module.exports = vocabRoute