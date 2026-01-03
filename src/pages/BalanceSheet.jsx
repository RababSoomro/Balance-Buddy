import { useMemo } from "react";
import { motion } from "framer-motion";
import { usePersistentState } from "../hooks/usePersistentState"; // custom hook

const InputRow = ({ label, value, setValue }) => (
  <div className="flex justify-between items-center gap-4 mb-3">
    <span className="text-sm text-gray-800 font-medium">{label}</span>
    <input
      type="number"
      value={value}
      onChange={(e) => setValue(Number(e.target.value))}
      className="w-32 px-3 py-1 rounded-lg border text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400"
      placeholder="0"
    />
  </div>
);

const GradientCard = motion(
  ({ title, subtitle, children, className, ...props }) => (
    <div
      className={`rounded-3xl border-[6px] border-indigo-700 shadow-[0_20px_40px_rgba(79,70,229,0.4)] bg-gradient-to-br from-purple-600 via-purple-500 to-purple-550/80 p-6 ${className}`}
      {...props}
    >
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <motion.p
        className="text-xs mb-4 text-white/90 animate-pulse"
        animate={{ color: ["#ffffff", "#ffd166", "#ffffff"] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {subtitle}
      </motion.p>
      <div className="bg-white rounded-2xl p-5 text-gray-800">{children}</div>
    </div>
  )
);

const BalanceSheet = () => {
  // Assets
  const [cash, setCash] = usePersistentState("cash", 0);
  const [bank, setBank] = usePersistentState("bank", 0);
  const [inventory, setInventory] = usePersistentState("inventory", 0);
  const [property, setProperty] = usePersistentState("property", 0);
  const [equipment, setEquipment] = usePersistentState("equipment", 0);

  // Liabilities
  const [bills, setBills] = usePersistentState("bills", 0);
  const [shortLoan, setShortLoan] = usePersistentState("shortLoan", 0);
  const [longLoan, setLongLoan] = usePersistentState("longLoan", 0);

  const totalCurrentAssets = cash + bank + inventory;
  const totalNonCurrentAssets = property + equipment;
  const totalAssets = totalCurrentAssets + totalNonCurrentAssets;

  const totalCurrentLiabilities = bills + shortLoan;
  const totalNonCurrentLiabilities = longLoan;
  const totalLiabilities = totalCurrentLiabilities + totalNonCurrentLiabilities;

  const equity = useMemo(
    () => totalAssets - totalLiabilities,
    [totalAssets, totalLiabilities]
  );

  return (
    <div className="min-h-screen p-6">
      {/* HEADER */}
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-700 via-purple-600 to-purple-500 bg-clip-text text-transparent drop-shadow-lg animate-pulse">
          Balance Statement
        </h1>
        <p className="text-gray-200 mt-2 text-sm md:text-base">
          A snapshot of your financial position, showing assets, liabilities, and equity
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {/* ASSETS */}
        <GradientCard
          title="Assets"
          subtitle="What the business owns"
          initial={{ x: -150, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="font-semibold mb-2 text-gray-800">Current Assets</h4>
          <InputRow label="Cash" value={cash} setValue={setCash} />
          <InputRow label="Bank Balance" value={bank} setValue={setBank} />
          <InputRow label="Inventory" value={inventory} setValue={setInventory} />
          <p className="text-sm font-medium mt-2 text-gray-700">
            Total Current Assets: {totalCurrentAssets}
          </p>

          <hr className="my-4" />

          <h4 className="font-semibold mb-2 text-gray-800">Non-Current Assets</h4>
          <InputRow label="Property" value={property} setValue={setProperty} />
          <InputRow label="Equipment" value={equipment} setValue={setEquipment} />
          <p className="text-sm font-medium mt-2 text-gray-700">
            Total Non-Current Assets: {totalNonCurrentAssets}
          </p>

          <p className="text-lg font-bold mt-4 text-indigo-800">
            Total Assets: {totalAssets}
          </p>
        </GradientCard>

        {/* LIABILITIES */}
        <GradientCard
          title="Liabilities"
          subtitle="What the business owes"
          initial={{ x: 150, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="font-semibold mb-2 text-gray-800">Current Liabilities</h4>
          <InputRow label="Bills" value={bills} setValue={setBills} />
          <InputRow label="Short-term Loan" value={shortLoan} setValue={setShortLoan} />
          <p className="text-sm font-medium mt-2 text-gray-700">
            Total Current Liabilities: {totalCurrentLiabilities}
          </p>

          <hr className="my-4" />

          <h4 className="font-semibold mb-2 text-gray-800">Non-Current Liabilities</h4>
          <InputRow label="Long-term Loan" value={longLoan} setValue={setLongLoan} />
          <p className="text-lg font-bold mt-4 text-indigo-800">
            Total Liabilities: {totalLiabilities}
          </p>
        </GradientCard>
      </div>

      {/* EQUITY */}
      <GradientCard
        title="Owner’s Equity"
        subtitle="What remains after paying all liabilities"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto mt-8"
      >
        <p className="text-3xl font-bold text-indigo-800">{equity}</p>
        <p className="text-xs mt-2 text-gray-600">Equity = Assets − Liabilities</p>
      </GradientCard>
    </div>
  );
};

export default BalanceSheet;
