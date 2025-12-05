// Properties TODO. TITLE, PRIORITY, ISCOMPLETE, DESCRIPTION, DUEDATE
type Todo = {
  title: string; // property title bertipe string
  priority: "High" | "Normal" | "Low"; // property priority bertipe union string literal
  isComplete: boolean; // property isComplete bertipe boolean
  description?: string; // property description bertipe string opsional
  dueDate: Date | string; // property dueDate bertipe union Date atau string
};

// function extendTodo menerima parameter bertipe Todo
function extendTodo(todo: Todo) {
  // Jika langsung menggunakan properti dari tipe yang salah, akan muncul error
  todo.dueDate.getDate(); // Error: 'getDate' tidak ada pada tipe 'string | Date'

  todo.title.toLowerCase(); // Aman, karena title pasti string
  
  todo.title.parseInt(); // Error: 'parseInt' tidak ada pada tipe 'string'

  // Menggunakan instanceof untuk memeriksa apakah dueDate adalah Date

  // tujuan dari instanceOf adalah untuk melakukan type guard
  if (todo.dueDate instanceof Date) {
    console.log(todo.dueDate.getDate()); // Aman, karena sekarang TypeScript tahu bahwa ini adalah Date
  } else {
    console.log(todo.dueDate); // Disini tipenya adalah string
  }
}
