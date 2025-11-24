// 1. Ambil elemen DOM
var inputGram = document.getElementById("emas-gram"); // input jumlah emas
var tombol = document.getElementById("hitung"); // tombol hitung
var hasil = document.getElementById("hasil"); // area output hasil
var historyList = document.getElementById("history"); // daftar riwayat

var riwayat = [];
//2.tentukan harga emas/gram
// TODO Isi dengan nilai harga emas/gram rumahan (misal: 1100000
var hargaEmasRupiah = 1100000;

//3. Fungsi menampilkan history dari localStorage
function muatHistory() {
  var data = localStorage.getItem("zakatHistory");// Ambil data dari localStorage key 'zakatHistory'
  if (data) {
    riwayat = JSON.parse(data);// Parsing ke array,
  } else {
    riwayat = [];
  }

  historyList.innerHTML = "";
  riwayat.forEach(function (item) {
    var li = document.createElement("li");// tampilkan list ke historyList.innerHTML
    li.textContent = item;
    historyList.appendChild(li);
  });
}

//4. Fungsi menyimpan history ke localStorage
function simpanHistory(text) {
  var data = localStorage.getItem("zakatHistory");
  var array = data ? JSON.parse(data) : [];

  array.unshift(text);

  if (array.length > 10) {
    array.pop();// hapus data paling lama
  }

  localStorage.setItem("zakatHistory", JSON.stringify(array));// Ambil daftar lama dari localStorage,

  muatHistory();// simpan ulang, lalu tampilkan ulang riwayat!

}

// 5. Event logic tombol Hitung
tombol.addEventListener("click", function () {
  // TODO ambil nilai input emas, parsing ke number, nisab  85
  var emas = parseFloat(inputGram.value);
  var nisab = 85;
  // TODO Jika input tidak valid, tampilkan pesan error dan return
  //validasi input
  if (isNaN(emas) || emas <= 0) {  //isNan:is not number yg artinya bukan angka
    hasil.textContent = "kasih jumlah emasnya yg bener dong!!";
    return;
  }

  // TODO Jika emas < nisab, tampilkan "Belum wajib zakat" dan simpan ke riwayat
  if (emas < nisab) {
    hasil.textContent = "belum wajib zakat";
    simpanHistory(
      "Emas " + emas + " gram belum wajib zakat harap ditabung dulu ya!!!"
    );
  } else {
    var hitungZakat = emas * 0.025;
    var rupiah = hitungZakat * hargaEmasRupiah;
    hasil.textContent =
      "Zakatmu adalah" + hitungZakat + "gram atau Rp." + rupiah;
    simpanHistory(
      "Zakat Emas " +
        emas +
        "gram adalah" +
        hitungZakat +
        "gram atau Rp." +
        rupiah
    );
  }
  // TODO Hitung zakat = emas * 0.025, rupiah = zakat * hargaEmasRupiah

  // TODO Kosongkan inputGram setelah proses
  inputGram.value = "";
});

//6. Jalankan fungsi menampilkan riwayat saat halaman dibuka
muatHistory();// TODO Panggil muatHistory() agar riwayat langsung tampil
