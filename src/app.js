const express = require('express');
const cors = require('./middleware/cors');
const publicationsRoutes = require('./routes/publications');
const authorsRoutes = require('./routes/authors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors);
app.use(express.json());

app.use('/api/publications', publicationsRoutes);
app.use('/api/authors', authorsRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});