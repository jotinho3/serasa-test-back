const publicationsData = require('../data/publications');

class PublicationsController {
    constructor(publications) {
        this.publications = publications;
    }

    getAllPublications(req, res) {
        res.json(this.publications);
    }
}

module.exports = new PublicationsController(publicationsData);