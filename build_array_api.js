// TODO: Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books
const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

// Today's date 
const TODAY = new Date("2026-12-01");

async function buildLibraryArrays() {
    try {
  
        const [booksResponse, authorsResponse, membersResponse, loansResponse] =
            await Promise.all([
                fetch(`${API_URL}/books`),
                fetch(`${API_URL}/authors`),
                fetch(`${API_URL}/members`),
                fetch(`${API_URL}/loans`)
            ]);

// Check that all requests were successful
        if (
            !booksResponse.ok ||
            !authorsResponse.ok ||
            !membersResponse.ok ||
            !loansResponse.ok
        ) {
            throw new Error("Failed to fetch library data");
        }

// Convert responses into JSON
        const books = await booksResponse.json();
        const authors = await authorsResponse.json();
        const members = await membersResponse.json();
        const loans = await loansResponse.json();


// 1. Use forEach() and push() to build an array of title and genre
        const bookDetails = [];

        books.forEach(book => {
            bookDetails.push({
                title: book.title,
                genre: book.genre
            });
        });

        console.log("Book Titles and Genres:", bookDetails);

// TODO: Use map() to build an array of member full names
const memberNames = members.map(member =>
  `${member.firstName} ${member.lastName}`);
console.log("Member Full Names:", memberNames);

// TODO: Build an array of all the genres, with no duplicates
const allGenres = [...new Set(books.map(book => book.genre))];

console.log("All Genres:", allGenres);

// TODO: Build an array of the books that are out of stock (available is 0)
const outOfStockBooks = books.filter(book => book.available === 0);

console.log("Out of Stock Books:", outOfStockBooks);

// TODO: Build an array of overdue loans: not yet returned and due before today
const overdueLoans = loans.filter(loan => loan.returnDate === null && new Date(loan.dueDate) < TODAY);

console.log("Overdue Loans:", overdueLoans);

// TODO: Combine the members and loans to build an array of { name, totalLoans } objects
const memberLoanTotals = members.map(member => {          
  const totalLoans = loans.filter(loan =>
    loan.memberId === member.id).length;

  return {
    name: `${member.firstName} ${member.lastName}`,
                totalLoans: totalLoans
  };
});

console.log("Member Loan Totals:", memberLoanTotals);

// BONUS TODO: Use template literals to display one of your arrays as an HTML list on a web page
const bookList = document.getElementById("bookList");

        if (bookList) {
            bookList.innerHTML = `
                <ul>
                    ${bookDetails.map(book =>
                        `<li>${book.title} - ${book.genre}</li>`
                    ).join("")}
                </ul>
            `;
        }

    } catch (error) {
        console.log("Sorry, something went wrong:", error.message);
    }
}
