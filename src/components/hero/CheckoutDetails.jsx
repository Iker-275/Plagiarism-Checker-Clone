import { Shield } from "lucide-react";
import { useCheckout } from "../../context/CheckoutContext"

export default function CheckoutDetails() {

  const {
    quantity,
    setQuantity,
    PRICE_PER_CHECK
  } = useCheckout();

  const increase = () => setQuantity((q) => Math.min(q + 1, 100));
  const decrease = () => setQuantity((q) => Math.max(q - 1, 1));

  const handleChange = (e) => {
    const value = Number(e.target.value);
    if (value >= 1 && value <= 100) {
      setQuantity(value);
    }
  };

  return (
    <>
      <div className="text-center mb-5">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-100 to-indigo-100 dark:from-violet-500/20 dark:to-indigo-500/20 border border-violet-200 dark:border-violet-500/30 text-violet-700 dark:text-violet-300 px-4 py-1.5 rounded-full font-semibold text-xs mb-3">
          <Shield size={14} />
          Secure Checkout
        </div>

        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">
          Buy Check Credits
        </h3>

        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Choose your preferred payment method
        </p>
      </div>


      <div className="bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-slate-900/50 dark:to-slate-800/50 rounded-xl p-4 mb-4 border border-violet-100 dark:border-violet-500/20">

        <div className="flex justify-between items-center mb-2">
          <span className="text-slate-600 dark:text-slate-400 text-sm">
            Price per check
          </span>

          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-violet-600 dark:text-violet-400">
              ${PRICE_PER_CHECK}
            </span>
          </div>
        </div>

        <div className="h-px bg-violet-200 dark:bg-violet-500/20"></div>

        <div className="flex justify-between items-center mt-2">
          <span className="text-slate-600 dark:text-slate-400 text-sm">
            Volume discounts
          </span>

          <span className="text-slate-800 dark:text-white font-semibold text-sm">
            Up to 33% off
          </span>
        </div>
      </div>


      <div className="mb-4">
        <label className="block text-xs text-slate-500 dark:text-slate-400 mb-2">
          Select Quantity
        </label>

        <div className="flex items-center gap-3">

          <button
            onClick={decrease}
            className="w-10 h-10 rounded-lg bg-violet-100 dark:bg-violet-500/20 hover:bg-violet-200 dark:hover:bg-violet-500/30 border border-violet-200 dark:border-violet-500/30 text-violet-700 dark:text-white font-bold text-lg transition-colors flex items-center justify-center"
          >
            -
          </button>


          <div className="flex-1 bg-slate-50 dark:bg-slate-900 rounded-lg px-4 py-2 text-center border border-slate-200 dark:border-violet-500/20">

            <input
              className="w-full bg-transparent text-center text-2xl font-bold text-slate-800 dark:text-white outline-none"
              min="1"
              max="100"
              type="number"
              value={quantity}
              onChange={handleChange}
            />

            <span className="text-slate-400 dark:text-slate-500 text-xs">
              checks
            </span>

          </div>


          <button
            onClick={increase}
            className="w-10 h-10 rounded-lg bg-violet-100 dark:bg-violet-500/20 hover:bg-violet-200 dark:hover:bg-violet-500/30 border border-violet-200 dark:border-violet-500/30 text-violet-700 dark:text-white font-bold text-lg transition-colors flex items-center justify-center"
          >
            +
          </button>

        </div>
      </div>
    </>
  );
}