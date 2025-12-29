/**
 * looping for:
 * - nilai awal
 * - nilai akhir/kondisi akhir
 * - increment/decrement
 */

for (let i = 0; i < 10; i++) {
    console.log(`looping ke-${i}`);
}

for (let i = 3; i > 0; i--) {
    console.log(`looping ke-${i}`);
}

/**
 * looping while 
 * menjalankan kode selama kondisi terpenuhi
 * kondisi itu jika salah tidak lagi di jalankan
 * cek dulu baru di jalankan
 */

let nilai = 0;

while(nilai < 5){
    console.log(nilai);
    nilai ++ 
}

/**
 * looping do while 
 * menjalankan kode selama kondisi terpenuhi
 * jika kondisi nya salah makan tetap berjalan 
 * kebalikan dari while 
 * jalankan dlu baru di cek
 */

let input;
let password  = "admin123";

do{
    input = prompt("Masukkan password");
} while (input != password);