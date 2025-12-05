type WrongSuccessResponse = {
  status: string; // Tidak literal
  data: { id: string; name: string }; // dia ingin mengecek properties yang bagian sini
};

type WrongErrorResponse = {
  status: number; // Tidak literal
  errorMessage: string;
};

type WrongApiResponse = WrongSuccessResponse | WrongErrorResponse;

function handleResponse3(res: WrongApiResponse) {
  if (typeof res.status === 'string') {
    console.log(res.data.name); // Error, TypeScript tidak bisa mempersempit tipe dengan benar
  } else {
    console.log(res.errorMessage.length); // Error, TypeScript tidak bisa mempersempit tipe dengan benar
  }
}