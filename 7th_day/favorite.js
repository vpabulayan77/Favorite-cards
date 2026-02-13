let books = []; //global variable to store the books
function fetchBooks() {
    fetch('books.json')
        .then(respons => respons.json())
        .then(data => {
            books = data;
            displayBooks();
        })
        .catch(error => console.error('Error fetching books:', error));
}

function displayBooks() {
    const booksContainer = document.getElementById('books');
    booksContainer.innerHTML = '';
    const favoriteBooks = JSON.parse(localStorage.getItem('favoriteBooks')) || [];
    
    books.forEach(book => {
        const bookElement = document.createElement('div');
        bookElement.className = 'book';
        if (favoriteBooks.includes(book.title)) {
            bookElement.classList.add('favorited');
        }
        bookElement.innerHTML = `
            <h2>${book.title}</h2>
            <p>Author: ${book.author}</p>
            <p>Published Year: ${book.published_year}</p>
            <p>Genre: ${book.genre}</p>
        `;
        booksContainer.appendChild(bookElement);
    });
}
function favoriteBooks() {
    addEventListener('click', (event) => {
        const bookCard = event.target.closest('.book');
        if (bookCard) {
            const bookTitle = bookCard.querySelector('h2').textContent;
            const favoriteBooks = JSON.parse(localStorage.getItem('favoriteBooks')) || [];
            if (!favoriteBooks.includes(bookTitle)) {
                favoriteBooks.push(bookTitle);
                localStorage.setItem('favoriteBooks', JSON.stringify(favoriteBooks));
                bookCard.classList.add('favorited');
                alert(`${bookTitle} has been added to your favorites!`);
            } else if (favoriteBooks.includes(bookTitle)) {
                const index = favoriteBooks.indexOf(bookTitle);
                if (index > -1) {
                    favoriteBooks.splice(index, 1);
                    localStorage.setItem('favoriteBooks', JSON.stringify(favoriteBooks));
                    bookCard.classList.remove('favorited');
                    alert(`${bookTitle} has been removed from your favorites!`);
                }
            }
        }
    });
}
document.addEventListener('DOMContentLoaded', () => {
    fetchBooks();
    favoriteBooks();
});