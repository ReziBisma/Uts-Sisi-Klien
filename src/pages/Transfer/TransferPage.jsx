import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { transaksiList } from "@/utils/Data/dummyData";
import { swalLogout, swalTransferBerhasil } from "@/utils/Helpers/SwalHelpers";
import TransferForm from "./components/TransferForm";
import TransactionList from "./components/TransactionList";

const TransferPage = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [transaksi, setTransaksi] = useState([]);
  const [loadingFetch, setLoadingFetch] = useState(true);
  const [saldo, setSaldo] = useState(user?.saldo ?? 0);

  useEffect(() => {
    setTimeout(() => {
      setTransaksi(transaksiList);
      setLoadingFetch(false);
    }, 1500);
  }, []);

  const formatRupiah = (nominal) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(nominal);

  const handleTransfer = ({ tujuan, nominal, pesan }) => {
    const newTrx = {
      id: `TRX${Date.now()}`,
      tanggal: new Date().toISOString(),
      tujuan,
      nominal,
      catatan: pesan,
      status: "Berhasil",
    };

    setTransaksi((prev) => [newTrx, ...prev]);

    setSaldo((prev) => {
      const newSaldo = prev - nominal;

      const updatedUser = { ...user, saldo: newSaldo };
      localStorage.setItem("user", JSON.stringify(updatedUser));

      return newSaldo;
    });

    toast.success(`Transfer ke ${tujuan} berhasil!`);
    swalTransferBerhasil(tujuan, nominal);
  };

  const handleHapusSemua = () => {
    setTransaksi([]);
  };

  const handleLogout = () => {
    swalLogout(() => {
      localStorage.removeItem("user");
      navigate("/");
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white">
      <Toaster position="top-right" />

      {/* HEADER */}
      <header className="backdrop-blur-md bg-white/5 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-semibold">💸 MyWallet</h1>
            <p className="text-xs text-gray-400">
              Welcome, {user?.name}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl text-sm"
          >
            Logout
          </button>
        </div>
      </header>

      {/* SALDO */}
      <section className="max-w-6xl mx-auto px-6 py-8">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>

          <p className="text-sm opacity-80">Total Balance</p>
          <h2 className="text-3xl font-bold mt-2">
            {formatRupiah(saldo)}
          </h2>
        </div>
      </section>

      {/* CONTENT */}
      <main className="max-w-6xl mx-auto px-6 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* FORM */}
          <div className="lg:col-span-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
            <h3 className="text-sm font-semibold mb-4 text-gray-300">
              Transfer Uang
            </h3>

            {/* FIX: bungkus biar ikut dark theme */}
            <div className="space-y-4 text-black">
              <TransferForm onTransfer={handleTransfer} saldo={saldo} />
            </div>
          </div>

          {/* TRANSAKSI */}
          <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold text-gray-300">
                Transaksi Baru - baru ini
              </h3>
              <button
                onClick={handleHapusSemua}
                className="text-xs text-red-400 hover:text-red-300"
              >
                Clear All
              </button>
            </div>

            <TransactionList
              transaksi={transaksi}
              loadingFetch={loadingFetch}
            />
          </div>

        </div>
      </main>
    </div>
  );
};

export default TransferPage;