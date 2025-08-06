//cara untuk membuat object dalam js ada 4 cara
//object literal
// let mahasiswa = {
//   nama: "Rahman",
//   energi: 10,
//   makan: function (porsi) {
//     this.energi = this.energi + porsi;
//     console.log(`halo ${this.nama}, selamat makan`);
//   },
// };

//function declaration
// function Mahasiswa(nama, energi) {
//   let mahasiswa = {};
//   mahasiswa.nama = nama;
//   mahasiswa.energi = energi;

//   mahasiswa.main = function (jam) {
//     this.energi -= jam;
//     console.log(`halo ${nama}, selamat bermain`);
//   };
//   mahasiswa.makan = function (porsi) {
//     this.energi += porsi;
//     console.log(`halo ${nama}, selamat makan`);
//   };
//   return mahasiswa;
// }
// let rahman = Mahasiswa("rahman", 10);

//constructor function
//keyword new
function Mahasiswa(nama, energi) {
  this.nama = nama;
  this.energi = energi;

  this.main = function (jam) {
    this.energi -= jam;
    console.log(`halo ${nama}, selamat bermain`);
  };
  this.makan = function (porsi) {
    this.energi += porsi;
    console.log(`halo ${nama}, selamat makan`);
  };
}
let rahman = new Mahasiswa("rahman", 10);

//object .create
