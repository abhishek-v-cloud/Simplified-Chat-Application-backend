
const tables = {
  movies: [
    { Title: "Inception", Year: 2010, Rating: 8.8 },
    { Title: "The Dark Knight", Year: 2008, Rating: 9.0 },
    { Title: "Interstellar", Year: 2014, Rating: 8.6 },
    { Title: "Parasite", Year: 2019, Rating: 8.5 },
    { Title: "Pulp Fiction", Year: 1994, Rating: 8.9 }
  ],

  books: [
    { Book: "1984", Author: "George Orwell", Rating: 9.1 },
    { Book: "Sapiens", Author: "Yuval Noah Harari", Rating: 9.0 },
    { Book: "Atomic Habits", Author: "James Clear", Rating: 8.8 }
  ],

  default: [
    { Item: "No data available", Value: "Hello, Have a good day" }
  ]
};

const descriptions = {
  movies: "Here are top movies with ratings.",
  books: "Here are some popular books.",
  default: "This is a mock response. Try asking about movies or books."
};

function getMockResponse(question = "") {
  const q = question.toLowerCase();

  if (q.includes("movie") || q.includes("film")) {
    return { table: tables.movies, description: descriptions.movies };
  }

  if (q.includes("book") || q.includes("read")) {
    return { table: tables.books, description: descriptions.books };
  }

  return { table: tables.default, description: descriptions.default };
}

module.exports = {
  tables,
  descriptions,
  getMockResponse
};
