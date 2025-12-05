// await untuk menunggu response API hingga selesai

const delay = (ms: number) => ({
  then(resolve: any) {
    setTimeout(resolve, ms);
  },
});

function fetchingData(callback: (result: string) => void) {
  fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch API");
      }
      return response.json();
    })
    .then((data) => {
      delay(2000).then(() => {
        callback(`Data fetched from API: ${data.title}`);
      });
    })
    .catch((error) => {
      callback(`Error: ${error.message}`);
    });
}


fetchingData((result) => {
  console.log(result);
});
