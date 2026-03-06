import { useCheckout } from "../../context/CheckoutContext";


function OrderSummary() {

    const { total } = useCheckout();

    return (
        <div className="bg-gradient-to-r from-violet-100 to-indigo-100 dark:from-violet-500/20 dark:to-indigo-500/20 rounded-xl p-3 mb-4 border border-violet-200 dark:border-violet-500/30">
            <div className="flex justify-between items-center">
                <span className="text-slate-700 dark:text-white font-semibold text-sm">Total Amount</span>
                <span className="text-2xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400 bg-clip-text text-transparent">${total}</span>
            </div>
        </div>

    

  );
}

export { OrderSummary }