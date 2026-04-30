import TransactionCard from "./TransactionCard";
import { swalHapusTransaksi } from "@/utils/Helpers/SwalHelpers";
import toast from "react-hot-toast";

const TransactionList = ({ transaksi, loadingFetch, onHapusSemua }) => {
  const handleHapus = () => {
    swalHapusTransaksi(() => {
      onHapusSemua();
      toast.success("Semua transaksi berhasil dihapus!");
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <span>📋</span> Riwayat Transaksi
        </h2>
        {transaksi.length > 0 && (
          <button
            onClick={handleHapus}
            className="text-sm text-red-500 hover:text-red-700 font-medium transition"
          >
            Hapus Semua
          </button>
        )}
      </div>

      {loadingFetch ? (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <svg className="animate-spin h-8 w-8 mb-3 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          <p className="text-sm">Memuat riwayat transaksi...</p>
        </div>
      ) : transaksi.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p className="text-4xl mb-3">📭</p>
          <p className="text-sm">Belum ada transaksi</p>
        </div>
      ) : (
        <div className="space-y-3">
          {transaksi.map((item) => (
            <TransactionCard key={item.id} transaksi={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionList;