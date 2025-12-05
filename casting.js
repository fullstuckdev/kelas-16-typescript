// OUTPUT API:
// {
// "userId": 1,
// "id": 1,
// "title": "delectus aut autem",
// "completed": false
// }
// Casting data JSON response ke tipe Todo
var result = fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then(function (response) { return response.json(); })
    .then(function (data) {
    var todo = {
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
