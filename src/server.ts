import express from 'express';
import books from './data/books';

const app = express();
app.use(express.json());

app.get('/books', (_req, res) => {
    res.json(books);
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running on http://localhost:\${port}`);
});