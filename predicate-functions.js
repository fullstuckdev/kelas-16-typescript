// bakal memilih animal secara acak antara cat atau dog
var animal = Math.random() > 0.5
    ? { meow: function () { return console.log("Meow"); } }
    : { bark: function () { return console.log("Bark"); } };
function isCat(animal) {
    // Mengembalikan true jika animal adalah Cat
    return animal.meow !== undefined;
}
if (isCat(animal)) {
    // Di dalam blok ini, TypeScript mengetahui bahwa `animal` adalah Cat
    animal.meow();
}
else {
    // Di dalam blok ini, TypeScript mengetahui bahwa `animal` adalah Dog
    animal.bark();
}
var animals = [
    { name: 'Eagle', fly: function () { return console.log('Flying'); } },
    { name: 'Shark', swim: function () { return console.log('Swimming'); } },
    { name: 'Penguin', swim: function () { return console.log('Swimming'); } },
];
// Fungsi type predicate untuk memeriksa apakah animal adalah Bird
function isBird(animal) {
    return animal.fly !== undefined;
}
function isFish(animal) {
    return animal.swim !== undefined;
}
// Filter burung dari array animals
var birds = animals.filter(isBird);
var fish = animals.filter(isFish);
birds.forEach(function (bird) { return bird.fly(); }); // TypeScript tahu bahwa `bird` adalah Bird di sini
fish.forEach(function (fish) { return fish.swim(); }); // TypeScript tahu bahwa `fish` adalah Fish di sini
