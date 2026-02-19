import { Request, Response } from "express";
import * as fileDb from "../services/fileDb"; // ดึง Service ที่เราเพิ่งสร้างมาใช้งาน

// จัดการหน้าแรก (GET /)
export const getHomePage = (req: Request, res: Response) => {
  res.render("index"); // สั่งให้แสดงผลไฟล์ index.ejs
};

// จัดการหน้ารายการหนังสือ (GET /books)
export const getAllBooks = (req: Request, res: Response) => {
  const books = fileDb.readBooks(); // ไปดึงข้อมูลหนังสือทั้งหมดมาจาก Service
  res.render("books", { books: books }); // ส่งข้อมูลหนังสือไปให้ไฟล์ books.ejs แสดงผล
};

// จัดการการค้นหาหนังสือ (GET /books/search)
export const searchBooksByName = (req: Request, res: Response) => {
  const name = req.query.name as string;
  
  if (!name) {
    return res.redirect("/books"); // ถ้าไม่ได้พิมพ์อะไรมา ให้เด้งกลับไปหน้าดูหนังสือทั้งหมด
  }

  const books = fileDb.searchBooks(name); // ไปค้นหาหนังสือจาก Service
  res.render("books", { books: books, searchQuery: name }); 
};

// จัดการการเพิ่มหนังสือ (POST /books)
export const createNewBook = (req: Request, res: Response) => {
  const bookName = req.body.bookName as string;
  
  if (bookName) {
    fileDb.addBook(bookName); // สั่ง Service ให้เพิ่มหนังสือลง JSON
  }
  
  res.redirect("/books"); // บังคับตามโจทย์: เพิ่มเสร็จแล้วให้ redirect กลับไปที่ /books
};