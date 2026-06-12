// Type data adalah jenis data yang digunakan untuk menyimpan nilai dalam variabel seperti string, number, array, object, boolean, null, dan undefined. Setiap jenis data memiliki karakteristik dan kegunaan yang berbeda dalam pemrograman JavaScript. Berikut adalah contoh penggunaan berbagai jenis type data dalam JavaScript:

// Syntax type data string
let nama = "said";
let alamat = "Jl. Sungai Lulut KM. 7";
console.log("Nama saya " + nama + " tinggal di " + alamat);
// OUTPUT: Nama saya said tinggal di Jl. Sungai Lulut KM. 7

// Syntax type data number
let angka1 = 10;
let angka2 = 5;
let jumlah = angka1 + angka2;
console.log("Hasil penjumlahan " + angka1 + " + " + angka2 + " = " + jumlah);
// OUTPUT: Hasil penjumlahan 10 + 5 = 15

// Syntax type data array
let jumlahOrang = ["said", "sopo", "sabil"];
let number = [1, 2, 3, 4, 5];
console.log('nama saya', jumlahOrang[0]); 
// OUTPUT: nama saya said karna jumlahOrang[0] adalah "said"
console.log('angka ke-4 adalah', number[4]) 
// OUTPUT: angka ke-4 adalah 5

// fungsi length untuk menghitung jumlah data dalam array yang dimulai dari 1, bukan 0
console.log('jumlah orang', jumlahOrang.length); 
// OUTPUT: jumlah orang 3
console.log(jumlahOrang, number); 
// OUTPUT: [ 'said', 'sopo', 'sabil' ] [ 1, 2, 3, 4, 5 ]

// Syntax type data object
let hewan = {
    hewan1: 'kucing',
    hewan2: 'anjing',
    hewan3: 'kelinci'
}
// hewan.hewan1 = adalah 'kucing' karena hewan1 adalah KEY dan kucing adalah VALUE
console.log('hewan peliharaan saya adalah', hewan.hewan1); 
// OUTPUT: hewan peliharaan saya adalah kucing

// Syntax type data boolean
let akuPunyaLaptop = true;
let akuPunyaRumah = false;
console.log('Aku ada Laptop??', akuPunyaLaptop, '(Benar)'); 
// OUTPUT: Aku ada Laptop?? true
console.log('Aku punya rumah??', akuPunyaRumah, '(Salah)'); 
// OUTPUT: Aku punya rumah?? false

// Syntax type data null
let dataKosong = null;
console.log('data ini adalah:', dataKosong, 'alias (kosong)');
// OUTPUT: data ini adalah: null alias (kosong)

// Syntax type data undefined
let dataTidakTerdefinisi;
console.log('data ini tidak', dataTidakTerdefinisi, 'alias (tidak terdefinisi)');
// OUTPUT: data ini tidak undefined alias (tidak terdefinisi)