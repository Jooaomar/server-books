const fs = require('fs')


function getAllBooks() {
    return JSON.parse(fs.readFileSync("books.json"))
}

function getBookForId(id) {
    const books = JSON.parse(fs.readFileSync("books.json"))

    const bookFilter = books.filter( book => book.id === id )[0]
    return bookFilter
}

function insertBook(newBook) {
    const books = JSON.parse(fs.readFileSync("books.json"))

    const newListBooks = [ ...books, newBook ]

    fs.writeFileSync("books.json", JSON.stringify(newListBooks))
}

function modifyBook(modify, id) {
    let currentBooks = JSON.parse(fs.readFileSync("books.json"))
    const idModify = currentBooks.findIndex(book => book.id === id)

    const modifyContent = {...currentBooks[idModify], ...modify}

    currentBooks[idModify] = modifyContent

    fs.writeFileSync("books.json", JSON.stringify(currentBooks))
}

function deleteForId(id) {
    const books = JSON.parse(fs.readFileSync("books.json"))
    
    const booksFilter = books.filter( book => book.id !== id )
    console.log(booksFilter)
    fs.writeFileSync("books.json", JSON.stringify(booksFilter))
}

module.exports = {
    getAllBooks,
    getBookForId,
    insertBook,
    modifyBook,
    deleteForId
}