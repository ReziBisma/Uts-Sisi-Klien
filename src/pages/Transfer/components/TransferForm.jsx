import { useState } from "react";
import toast from "react-hot-toast";
import { daftarRekening } from "@/utils/Data/dummyData";

const TransferForm = ({ onTransfer, saldo }) => {
  const [form, setForm] = useState({
    tujuan: "",
    nominal: "",
    pesan: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi
    if (!form.tujuan) {
      toast.error("Pilih rekening tujuan terlebih dahulu!");
      return;
    }
    if (!form.nominal || isNaN(form.nominal) || Number(form.nominal) < 1000) {
      toast.error("Nominal minimal Rp 1.000!");
      return;
    }
    if (Number(form.nominal) > saldo) {
      toast.error("Saldo tidak mencukupi!");
      return;
    }

    // Loading 2 detik
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onTransfer({
        tujuan: form.tujuan,
        nominal: Number(form.nominal),
        pesan: form.pesan,
      });
      setForm({ tujuan: "", nominal: "", pesan: "" });
    }, 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-2">
        <span>💸</span> Form Transfer
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Rekening Tujuan */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Rekening Tujuan
          </label>
          <select
            name="tujuan"
            value={form.tujuan}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">-- Pilih Rekening --</option>
            {daftarRekening.map((rek) => (
              <option key={rek.id} value={rek.nama}>
                {rek.nama} - {rek.noRek}
              </option>
            ))}
          </select>
        </div>

        {/* Nominal */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nominal (Rp)
          </label>
          <input
            type="number"
            name="nominal"
            value={form.nominal}
            onChange={handleChange}
            placeholder="Contoh: 100000"
            min={1000}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-400 mt-1">Minimal Rp 1.000</p>
        </div>

        {/* Pesan */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Pesan <span className="text-gray-400">(opsional)</span>
          </label>
          <textarea
            name="pesan"
            value={form.pesan}
            onChange={handleChange}
            placeholder="Tambahkan catatan transfer..."
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-lg transition duration-200 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              Memproses...
            </>
          ) : (
            "Transfer Sekarang"
          )}
        </button>
      </form>
    </div>
  );
};

export default TransferForm;