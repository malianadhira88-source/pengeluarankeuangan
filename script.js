const form = document.getElementById('form-transaksi');
const keteranganInput = document.getElementById('keterangan');
const jumlahInput = document.getElementById('jumlah');
const jenisInput = document.getElementById('jenis');
const daftarTransaksi = document.getElementById('daftar-transaksi');
const saldoEl = document.getElementById('saldo');
const totalMasukEl = document.getElementById('total-masuk');
const totalKeluarEl = document.getElementById('total-keluar');

// Ambil data tersimpan dari LocalStorage
let transaksi = JSON.parse(localStorage.getItem('dataKeuangan')) || [];

// Format angka ke Rupiah
function formatRupiah(angka) {
  return 'Rp ' + angka.toLocaleString('id-ID');
}

// Render tampilan daftar & hitung saldo
function updateTampilan() {
  daftarTransaksi.innerHTML = '';
  let masuk = 0;
  let keluar = 0;

  transaksi.forEach((item, index) => {
    if (item.jenis === 'masuk') {
      masuk += item.jumlah;
    } else {
      keluar += item.jumlah;
    }

    const li = document.createElement('li');
    li.classList.add(item.jenis === 'masuk' ? 'plus' : 'minus');

    li.innerHTML = `
      <div class="info-transaksi">
        <strong>${item.keterangan}</strong>
        <small>${item.tanggal}</small>
      </div>
      <div>
        <span style="font-weight:bold; color:${item.jenis === 'masuk' ? '#16a34a' : '#dc2626'}">
          ${item.jenis === 'masuk' ? '+' : '-'}${formatRupiah(item.jumlah)}
        </span>
        <button class="btn-hapus" onclick="hapusTransaksi(${index})">Hapus</button>
      </div>
    `;
    daftarTransaksi.appendChild(li);
  });

  const saldo = masuk - keluar;
  saldoEl.innerText = formatRupiah(saldo);
  totalMasukEl.innerText = '+' + formatRupiah(masuk);
  totalKeluarEl.innerText = '-' + formatRupiah(keluar);

  // Simpan ke penyimpanan browser
  localStorage.setItem('dataKeuangan', JSON.stringify(transaksi));
}

// Tambah transaksi baru
form.addEventListener('submit', function(e) {
  e.preventDefault();

  const keterangan = keteranganInput.value.trim();
  const jumlah = parseInt(jumlahInput.value);
  const jenis = jenisInput.value;
  const tanggal = new Date().toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric'
  });

  if (keterangan === '' || isNaN(jumlah) || jumlah <= 0) return;

  transaksi.unshift({ keterangan, jumlah, jenis, tanggal });
  
  keteranganInput.value = '';
  jumlahInput.value = '';
  updateTampilan();
});

// Hapus transaksi
function hapusTransaksi(index) {
  transaksi.splice(index, 1);
  updateTampilan();
}

// Jalankan saat pertama kali dibuka
updateTampilan();