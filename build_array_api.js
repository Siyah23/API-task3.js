const API_BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function buildLibraryArrays() {
    try {
// Fetch library data
        const response = await fetch(API_BASE_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch library data");
        }

        const data = await response.json();

        const books = data.books;
        const members = data.members;
        const loans = data.loans;

// 1. Use forEach() and push() to build an array
        const bookDetails = [];

        books.forEach(book => {
            bookDetails.push({
                title: book.title,
                genre: book.genre
            });
        });

        console.log("1. BOOK TITLES AND GENRES:");
        console.log(bookDetails);


// 2. Use map() to get member full names
        const memberNames = members.map(member => {
            if (member.name) {
                return member.name;
            }

            return `${member.firstName} ${member.lastName}`;
        });

        console.log("2. MEMBER FULL NAMES:");
        console.log(memberNames);


// 3. Get all genres without duplicates
        const allGenres = [...new Set(
            books.map(book => book.genre)
        )];

        console.log("3. UNIQUE BOOK GENRES:");
        console.log(allGenres);


// 4. Get books that are out of stock
        const outOfStockBooks = books.filter(book =>
            Number(book.available) === 0
        );

        console.log("4. OUT OF STOCK BOOKS:");
        console.log(outOfStockBooks);


// 5. Get overdue loans
// Today's date: 1 December 2026
        const today = new Date("2026-12-01T00:00:00");

        const overdueLoans = loans.filter(loan => {
            const notReturned =
                loan.returned === false ||
                loan.returned === null ||
                loan.returned === undefined ||
                loan.returnDate === null;

            const dueDate = new Date(loan.dueDate);

            return (
                notReturned &&
                !isNaN(dueDate.getTime()) &&
                dueDate < today
            );
        });

        console.log("5. OVERDUE LOANS:");
        console.log(overdueLoans);


// 6. Combine members and loans
        const memberLoanTotals = members.map(member => {
            const totalLoans = loans.filter(loan =>
                Number(loan.memberId) === Number(member.id)
            ).length;

            const name = member.name ||
                `${member.firstName} ${member.lastName}`;

            return {
                name: name,
                totalLoans: totalLoans
            };
        });

        console.log("6. MEMBER LOAN TOTALS:");
        console.log(memberLoanTotals);


        console.log("ALL TASKS COMPLETED SUCCESSFULLY!");

    } catch (error) {
        console.error("Library API Error:", error.message);
    }
}
buildLibraryArrays();
