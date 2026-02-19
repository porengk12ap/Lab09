import express from "express";
import path from "path";

// นำเข้า Controller ที่เราสร้างไว้เพื่อมาผูกกับ Routes
import { 
  getHomePage, 
  getAllBooks, 
  searchBooksByName, 
  createNewBook 
} from "./controllers/bookController";

const app = express();
const PORT = 3000;

// --- การตั้งค่า (App Setup) ---
// ตั้งค่าให้ Express รู้ว่าเราจะใช้ EJS เป็น View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ตั้งค่าให้ Express สามารถรับข้อมูลจากฟอร์ม (POST Request) ได้
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// --- การกำหนดเส้นทาง (Routes) ---
// GET / : หน้าแรก
app.get("/", getHomePage);

// GET /books/search?name=... : ค้นหาหนังสือ (ต้องเอาไว้ก่อน /books เพื่อไม่ให้สับสน)
app.get("/books/search", searchBooksByName);

// GET /books : แสดงหนังสือทั้งหมด
app.get("/books", getAllBooks);

// POST /books : เพิ่มหนังสือใหม่
app.post("/books", createNewBook);

// --- เริ่มเซิร์ฟเวอร์ ---
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});