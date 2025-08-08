//cara untuk membuat object dalam js ada 4 cara
//object literal
//PROBLEM = tidak efektif untuk kasus yang banyak
// let mahasiswa = {
//   nama: "Rahman",
//   energi: 10,
//   makan: function (porsi) {
//     this.energi = this.energi + porsi;
//     console.log(`halo ${this.nama}, selamat makan`);
//   },
// };

// function declaration
//ini lebih efektif dari object literal tapi kelemahannya jika ada yang ditambah atau dihapus maka akan melakukannya dua kali. solusi untuk kasus ini adalah dengan menggunakan object.create()
const methodMahasiswa = {
  main: function (jam) {
    this.energi -= jam;
    console.log(`halo ${this.nama}, selamat bermain`);
  },
  makan: function (porsi) {
    this.energi += porsi;
    console.log(`halo ${this.nama}, selamat makan`);
  },
  tidur: function (jam) {
    this.energi += jam * 2;
    console.log(`halo ${this.nama}, selamat tidur`);
  },
  olahraga: function (jam) {
    this.energi -= jam * 2;
    console.log(`halo ${this.nama}, semangat`);
  },
};
function Mahasiswa(nama, energi) {
  let mahasiswa = Object.create(methodMahasiswa);
  mahasiswa.nama = nama;
  mahasiswa.energi = energi;

  return mahasiswa;
}
let rahman = Mahasiswa("rahman", 10);

//constructor function
//keyword new
// function Mahasiswa(nama, energi) {
//   this.nama = nama;
//   this.energi = energi;

//   this.main = function (jam) {
//     this.energi -= jam;
//     console.log(`halo ${nama}, selamat bermain`);
//   };
//   this.makan = function (porsi) {
//     this.energi += porsi;
//     console.log(`halo ${nama}, selamat makan`);
//   };
// }
// let rahman = new Mahasiswa("rahman", 10);

//object .create()
