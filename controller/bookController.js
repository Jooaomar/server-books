const { getBookForId, insertBook, getAllBooks, modifyBook, deleteForId } = require("../services/bookService")

function getBooks(req, res) {
    try {
        const books = getAllBooks()
        res.send(books)
    } catch (error) {
        // console.log(error)
        res.status(500)
        res.send(error.message)
    }
}

function getBook(req, res) {
    try {
        const id = req.params.id
        const book = getBookForId(id)
        if (!book) {
            res.status(422)
            res.send("Book not found")
        }
        res.send(book)
    } catch (error) {
        res.status(500)
        res.send(error.message)
    }
}

function postBook(req, res) {
    try {
        const bookNew = insertBook(req.body)
        res.status(201)
        res.send(bookNew)
    } catch (error) {
        res.status(500)
        res.send({error})
    }
}

function patchBook(req, res) {
    try {
        const books = modifyBook(req.body, req.params.id)
        res.send(books)
    } catch (error) {
        res.status(500)
        res.send({error})
    }
}

function deleteBook(req, res) {
    try {
        const idDelet = deleteForId(req.params.id)
        res.send({idDelet})
    } catch (error) {
        res.status(500)
        res.send(error.message)
    }
}

module.exports = {
    getBooks,
    getBook,
    postBook,
    patchBook,
    deleteBook
}