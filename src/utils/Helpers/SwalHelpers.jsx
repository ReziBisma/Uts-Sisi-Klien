import Swal from "sweetalert2";

export const swalLogout = (onConfirm) => {
  Swal.fire({
    title: "Konfirmasi Logout",
    text: "Apakah Anda yakin ingin keluar?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Ya, Logout",
    cancelButtonText: "Batal",
  }).then((result) => {
    if (result.isConfirmed) {
      onConfirm();
    }
  });
};

export const swalHapusTransaksi = (onConfirm) => {
  Swal.fire({
    title: "Hapus Semua Transaksi?",
    text: "Riwayat transaksi akan dihapus permanen!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Ya, Hapus",
    cancelButtonText: "Batal",
  }).then((result) => {
    if (result.isConfirmed) {
      onConfirm();
    }
  });
};

export const swalTransferBerhasil = (tujuan, nominal) => {
  Swal.fire({
    title: "Transfer Berhasil! 🎉",
    html: `Transfer ke <b>${tujuan}</b> sebesar <b>Rp ${nominal.toLocaleString("id-ID")}</b> berhasil.`,
    icon: "success",
    confirmButtonColor: "#3085d6",
    confirmButtonText: "OK",
  });
};