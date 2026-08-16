const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json())

app.get('/', (req,res)=>{
    res.send('book management server is coming today')
});

const books = [
  { id: 1, name: "Math",  },
  { id: 2, name: "Physics", },
  { id: 3, name: "Chemistry",  },
];

app.post('/books', (req,res)=>{
    console.log('post method called', req.body);
    const newBook = req.body;
    newBook.id = books.length + 1;
    books.push(newBook);
    res.send(newBook)
})

app.get('/books', (req,res)=>{
    res.send(books)
} )

app.listen(port,()=>{
    console.log(`book management server is running on port: ${port}`)
})