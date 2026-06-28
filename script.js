// =======================
// LOGIN
// =======================
function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username == "" || password == "") {
        alert("Username dan Password tidak boleh kosong!");
        return;
    }

    alert("Login berhasil. Selamat datang, " + username + "!");
    window.location.href = "index.html";
}


// =======================
// TRANSAKSI
// =======================
let nomor = 2;

function tambahData() {

    let nama = document.getElementById("nama").value;
    let buku = document.getElementById("buku").value;
    let tanggal = document.getElementById("tanggal").value;

    if (nama == "" || buku == "" || tanggal == "") {
        alert("Semua data harus diisi!");
        return;
    }

    let tabel = document.getElementById("dataTransaksi");

    let baris = tabel.insertRow();

    baris.insertCell(0).innerHTML = nomor;
    baris.insertCell(1).innerHTML = nama;
    baris.insertCell(2).innerHTML = buku;
    baris.insertCell(3).innerHTML = tanggal;

    nomor++;

    alert("Transaksi berhasil ditambahkan!");

    // Mengosongkan form
    document.getElementById("nama").value = "";
    document.getElementById("buku").value = "";
    document.getElementById("tanggal").value = "";
}