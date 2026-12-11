import { useState } from "react";

function Q20_LibraryManagement() {
    const [available, setAvailable] = useState(100);
    const [issuedBooks, setIssuedBooks] = useState([]);
    const [bookName, setBookName] = useState("");
    const [message, setMessage] = useState("");

    function issueBook() {
        const name = bookName.trim();

        if (name === "") {
            setMessage("Enter book name");
        } else if (available === 0) {
            setMessage("No books available");
        } else {
            setIssuedBooks([...issuedBooks, name]);
            setAvailable(available - 1);
            setBookName("");
            setMessage("Book issued successfully");
        }
    }

    function returnBook() {
        const name = bookName.trim();

        if (issuedBooks.length === 0) {
            setMessage("No issued books to return");
            return;
        }

        const index = issuedBooks.findIndex(
            (book) => book.toLowerCase() === name.toLowerCase()
        );

        if (index === -1) {
            setMessage("This book is not in issued list");
        } else {
            const updatedBooks = issuedBooks.filter(
                (_, i) => i !== index
            );

            setIssuedBooks(updatedBooks);
            setAvailable(available + 1);
            setBookName("");
            setMessage("Book returned successfully");
        }
    }

    return (
        <div>
            <h2>20. Library Book Management</h2>

            <h3>Available Books: {available}</h3>
            <h3>Issued Books: {issuedBooks.length}</h3>

            <input
                type="text"
                value={bookName}
                onChange={(e) => setBookName(e.target.value)}
                placeholder="Enter book name"
            />

            <button onClick={issueBook}>Issue Book</button>
            <button onClick={returnBook}>Return Book</button>

            <p>{message}</p>

            <h3>Issued Book List</h3>

            {issuedBooks.map((book, index) => (
                <p key={index}>{book}</p>
            ))}
        </div>
    );
}

export default Q20_LibraryManagement;