import fs from "fs";
import path from "path";

export type Book = {
  bookNo: number;
  bookName: string;
};

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

function readDb(): DbShape {
  if (!fs.existsSync(dbPath)) {
    const dir = path.dirname(dbPath);

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const initialData: DbShape = { books: [] };
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2), "utf-8");
    return initialData;
  }

  const text = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(text);
}

function writeDb(db: DbShape) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
}

export function readBooks(): Book[] {
  return readDb().books;
}

export function addBook(bookName: string): Book {
  if (!bookName || bookName.trim() === "") {
    throw new Error("Book name is required");
  }

  const db = readDb();

  const maxNo =
    db.books.length > 0
      ? Math.max(...db.books.map((b) => b.bookNo))
      : 0;

  const newBook: Book = {
    bookNo: maxNo + 1,
    bookName: bookName.trim(),
  };

  db.books.push(newBook);
  writeDb(db);

  return newBook;
}

export function deleteBook(bookNo: number): boolean {
  const db = readDb();

  const index = db.books.findIndex((b) => b.bookNo === bookNo);

  if (index === -1) return false;

  db.books.splice(index, 1);
  writeDb(db);

  return true;
}

export function searchBooks(name: string) {
    throw new Error("Function not implemented.");
}
