// Perulangan for
for (let i = 0;i < 5; i++) {
    console.log(`Perulangan ke i- ${i}`);
}

// Perulangan while
let x = 0
while (x < 5) {
    console.log(`Perulangan ke x - ${x}`);
    x++;
}

// Perulangan do while, kondisi (while) harus dijalankan diluar do
let u = 0
do {
    console.log(`Perulangan ke u - ${u}`);
    u++;
} while (u < 5);

// Perulangan for of, digunakan untuk mengiterasi elemen dalam array
const nama = ['Andi', 'Budi', 'Umar'];
for (let list of nama) {
    console.log(`Nama - ${list}`);
}

// Perulangan for in, digunakan untuk mengiterasi index dalam array
const orang = ['Amin', 'Ali', 'Aji'];
for (let daftar in orang) {
    console.log(`Nama - ${[daftar]}`);
}