import { motion } from "framer-motion";
import { usePersistentState } from "../hooks/usePersistentState";

// Inline InputRow component
const InputRow = ({ label, value, setValue }) => (
  <div className="flex justify-between items-center gap-4 mb-3">
    <span className="text-sm text-gray-800 font-medium">{label}</span>
    <input
      type="number"
      value={value}
      onChange={(e) => setValue(Number(e.target.value))}
      placeholder="0"
      className="w-32 px-3 py-1 rounded-lg border text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400"
    />
  </div>
);

// GradientCard as motion component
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

const IncomeStatement = () => {
  const [revenue, setRevenue] = usePersistentState("revenue", 0);
  const [cogs, setCogs] = usePersistentState("cogs", 0);
  const [salaries, setSalaries] = usePersistentState("salaries", 0);
  const [rent, setRent] = usePersistentState("rent", 0);
  const [utilities, setUtilities] = usePersistentState("utilities", 0);
  const [marketing, setMarketing] = usePersistentState("marketing", 0);
  const [interest, setInterest] = usePersistentState("interest", 0);
  const [tax, setTax] = usePersistentState("tax", 0);

  const totalOperatingExpenses = salaries + rent + utilities + marketing;
  const grossProfit = revenue - cogs;
  const operatingIncome = grossProfit - totalOperatingExpenses;
  const incomeBeforeTax = operatingIncome - interest;
  const netIncome = incomeBeforeTax - tax;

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
          Income Statement
        </h1>
        <p className="text-gray-200 mt-2 text-sm md:text-base">
          A financial report showing revenues, expenses, and profits over a period
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {/* REVENUE */}
        <GradientCard
          title="Revenue & COGS"
          subtitle="Money earned from business operations"
          initial={{ x: -150, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <InputRow label="Sales Revenue" value={revenue} setValue={setRevenue} />
          <InputRow label="COGS" value={cogs} setValue={setCogs} />
          <p className="mt-4 font-bold text-indigo-800">Gross Profit: {grossProfit}</p>
        </GradientCard>

        {/* OPERATING EXPENSES */}
        <GradientCard
          title="Operating Expenses"
          subtitle="Day-to-day business costs"
          initial={{ x: 150, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <InputRow label="Salaries" value={salaries} setValue={setSalaries} />
          <InputRow label="Rent" value={rent} setValue={setRent} />
          <InputRow label="Utilities" value={utilities} setValue={setUtilities} />
          <InputRow label="Marketing" value={marketing} setValue={setMarketing} />
          <p className="mt-4 font-bold text-indigo-800">Operating Income: {operatingIncome}</p>
        </GradientCard>
      </div>

      {/* FINAL RESULT */}
      <GradientCard
        title="Final Result"
        subtitle="Profit after all expenses & taxes"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto mt-8"
      >
        <InputRow label="Interest Expense" value={interest} setValue={setInterest} />
        <InputRow label="Tax" value={tax} setValue={setTax} />
        <p className="mt-4 text-2xl font-extrabold text-indigo-800">Net Income: {netIncome}</p>
      </GradientCard>
    </div>
  );
};

export default IncomeStatement;
