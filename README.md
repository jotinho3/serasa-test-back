# Blog API

This project is a simple mock data delivery API for a personal blog page built with Node.js and Express. It provides endpoints to retrieve publications and authors without using a database.

## Project Structure

```
blog-api
├── src
│   ├── app.js                  # Entry point of the application
│   ├── routes                  # Contains route definitions
│   │   ├── publications.js      # Routes for publications
│   │   └── authors.js           # Routes for authors
│   ├── controllers             # Contains controller logic
│   │   ├── publicationsController.js # Logic for handling publications
│   │   └── authorsController.js      # Logic for handling authors
│   ├── data                    # Contains mock data
│   │   ├── authors.js           # Mock data for authors
│   │   └── publications.js       # Mock data for publications
│   └── middleware              # Contains middleware
│       └── cors.js             # CORS middleware
├── package.json                # NPM configuration file
└── README.md                   # Project documentation
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   cd blog-api
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the server:
   ```
   npm start
   ```

## API Endpoints

### Get All Publications

- **Endpoint:** `/api/publications`
- **Method:** GET
- **Description:** Retrieves a list of all publications.

### Get All Authors

- **Endpoint:** `/api/authors`
- **Method:** GET
- **Description:** Retrieves a list of all authors.

## Mock Data Structure

### Authors

Each author object contains:
- `authorId`: Unique identifier for the author
- `name`: Name of the author
- `x.com`: URL to the author's x.com profile
- `linkedin`: URL to the author's LinkedIn profile
- `website`: URL to the author's personal website

### Publications

Each publication object contains:
- `authorId`: ID of the author who wrote the publication
- `date`: Date of publication
- `title`: Title of the publication
- `category`: Category of the publication
- `description`: Brief description of the publication

## License

This project is licensed under the MIT License.