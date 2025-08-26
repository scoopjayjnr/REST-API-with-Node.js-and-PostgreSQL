const router = require('express').Router()
const productController = require('../controllers/productControllers')

router.get('/products', productController.getAllProducts )
router.get('/products/id', productController.getProductById)
router.get('/products/category/:categoryId', productController.getProductByCategoryId)
router.post('products', productController.createProduct)
router.put('/product/:id', productController.updateProduct)
router.delete('product/:id', productController.deleteProduct)

module.exports = router