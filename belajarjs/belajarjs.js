 // bikin variabel pakai const
    const pesan = "Halo, aku pake const!";

    // ambil elemen tombol
    const tombol = document.getElementById("tombol");
    const output = document.getElementById("output");

    // pas tombol di-klik
    tombol.addEventListener("click", function() {
      output.innerHTML = pesan; // tampilkan isi const
    });

    // Const dengan array
const buah = ["apel", "mangga"];
const arrayOutput = document.getElementById("arrayOutput");
arrayOutput.innerHTML = buah.join(", ");

document.getElementById("btnArray").addEventListener("click", function() {
  buah.push("pisang", "anggur", "delima"); // masih bisa nambahin item baru
  arrayOutput.innerHTML = buah.join(", ");
});

// Const dengan object
const user = { nama: "Dillzy", umur: 20 };
const objectOutput = document.getElementById("objectOutput");
objectOutput.innerHTML = `Nama: ${user.nama}, Umur: ${user.umur}`;

document.getElementById("btnObject").addEventListener("click", function() {
  user.umur++; // bisa ubah isi property object
  objectOutput.innerHTML = `Nama: ${user.nama}, Umur: ${user.umur}`
});