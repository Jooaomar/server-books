const { Router } = require('express')
const { getBooks, postBook, getBook, patchBook, deleteBook } = require('../controller/bookController')

const router = Router()

router.get('/', getBooks)

router.get('/:id', getBook)

router.post('/', postBook)

router.patch('/:id', patchBook)

router.delete('/:id', deleteBook)

module.exports = router