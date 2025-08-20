const router = require('express').Router()
const productController = require('../controllers/productControllers')

router.get('/products', productController.getAllProducts )
router.post('products', productController.createProduct)

module.exports = router