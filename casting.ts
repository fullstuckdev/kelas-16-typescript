// OUTPUT API:
// {
// "userId": 1,
// "id": 1,
// "title": "delectus aut autem",
// "completed": false
// }

// BEFORE CASTING:
// {
// "userId": 1,
// "id": 1,
// "title": "delectus aut autem",
// "completed": false
// }

// AFTER CASTING:
// {
//   title: string; // title
//   priority: "High" | "Normal" | "Low"; // priority
//   isComplete: boolean; // isComplete
//   userId: nu
// }

// OBJECT TODO
type Todo = {
  title: string; // title
  priority: "High" | "Normal" | "Low"; // priority
  isComplete: boolean; // isComplete
  userId: number; // userId
};

// Casting data JSON response ke tipe Todo
const result = fetch("https://jsonplaceholder.typicode.com/todos/1")
  .then((response) => response.json())
  .then((data) => {
    const todo: Todo = {
      title: data.title,
      priority: "Normal", // field tambahan karena API tidak punya
      isComplete: data.completed, // convert nama field
      userId: data.userId, // ambil dari API
    };

    console.log(todo);
    return todo;
  });
// console.log(result);

// result.then((todo) => {
//   console.log("Title:", todo.title);
//   console.log("Priority:", todo.priority);
//   console.log("Is Complete:", todo.isComplete);
//   console.log("User ID:", todo.userId);
// });
