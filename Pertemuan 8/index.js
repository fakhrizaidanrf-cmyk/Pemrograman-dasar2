// alert('Hello World');

let a = 5;
let b = 10;
let c = 15;
let penjumlahan = a + b + c;
let pengurangan = c - b - a;
let perkalian = a * b;
let pembagian = c / a;

console.log(`hasil penjumlahan: ${penjumlahan}`);
console.log(`hasil pengurangan: ${pengurangan}`);
console.log(`hasil perkalian: ${perkalian}`);
console.log(`hasil pembagian: ${pembagian}`);

let namalengkap = `Fakhri Zaidan Rahman Febryan`;
let usia = 13;
let pendidikan = `SMP`;
let hobi = [`berenang`, `piano`, `game`];
console.log(`namalengkap: ${namalengkap}, usia: ${usia}, pendidikan: ${pendidikan}, hobi: ${hobi}`);
window.alert(`namalengkap: ${namalengkap}, usia: ${usia}, pendidikan: ${pendidikan}, hobi: ${hobi}`);

console.error(`pesan ini error`);
console.warn(`pesan peringatan`);

function shownama() {
    window.alert(`namalengkap: ${namalengkap}, usia: ${usia}, pendidikan: ${pendidikan}, hobi: ${hobi}`);
}

let nama = prompt(`masukkan nama`);
let umur = prompt(`masukkan umur`);
let pekerjaan = prompt(`masukkan pekerjaan`);
console.log(`nama: ${nama}\numur: ${umur}\npekerjaan: ${pekerjaan}`);

