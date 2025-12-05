var delay = function (ms) { return ({
    then: function (resolve) {
        setTimeout(resolve, ms);
    },
}); };
function fetchingData(callback) {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
        .then(function (response) {
        if (!response.ok) {
            throw new Error("Failed to fetch API");
        }
        return response.json();
    })
        .then(function (data) {
        delay(2000).then(function () {
            callback("Data fetched from API: ".concat(data.title));
        });
    })
        .catch(function (error) {
        callback("Error: ".concat(error.message));
    });
}
fetchingData(function (result) {
    console.log(result);
});
