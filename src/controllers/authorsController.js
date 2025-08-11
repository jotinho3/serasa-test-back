const authorsData = require('../data/authors');

class AuthorsController {
    constructor(authors) {
        this.authors = authors;
    }

    getAllAuthors(req, res) {
        res.json(this.authors);
    }
}

module.exports = new AuthorsController(authorsData);