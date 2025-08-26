const router = require('express').Router()
const categoryController = require('../controllers/categoryControllers')

router.get('/categories', categoryController.getAllCategories )
router.post('/categories', categoryController.createCategory)
router.put('/category/:id', categoryController.updateCategory)
router.delete('/categories/:id', categoryController.deleCategory)

module.exports = router