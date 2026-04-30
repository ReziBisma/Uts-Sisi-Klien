const TransactionCard = ({ transaksi }) => {
  const formatRupiah = (nominal) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(nominal);

  const formatTanggal = (tanggal) => {
    return new Date(tanggal).toLocaleString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-4 flex items-start gap-4 hover:shadow-md transition">
      {/* Icon */}
      <div className="flex-shrink-0 w-11 h-11 bg-blue-100 rounded-full flex items-center justify-center text-xl">
        💸
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-semibold text-gray-800 text-sm">{transaksi.tujuan}</p>
            {transaksi.catatan && (
              <p className="text-xs text-gray-500 mt-0.5 truncate">{transaksi.catatan}</p>
            )}
            <p className="text-xs text-gray-400 mt-1">{formatTanggal(transaksi.tanggal)}</p>
          </div>
          <div className="text-right flex-shrink-0 ml-2">
            <p className="font-bold text-red-500 text-sm">
              -{formatRupiah(transaksi.nominal)}
            </p>
            <span className="inline-block mt-1 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
              {transaksi.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionCard;