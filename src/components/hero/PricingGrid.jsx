import { Import } from "lucide-react";
import { useCheckout } from "../../context/CheckoutContext";
import { PricingButton } from "./HeroPayment";

const pricingOptions = [
  { amount: 5, discount: "5" },
  { amount: 10, discount: "10" },
  { amount: 20, discount: "20" },
  { amount: 25, discount: 8,  },
  { amount: 50, discount: 17,  },
  { amount: 100, discount: 33,  },
];

function PricingGrid() {

  const { quantity, setQuantity } = useCheckout();

  return (

    <div className="grid grid-cols-3 gap-2 mb-4">
                      {pricingOptions.map((opt) => (
                        <PricingButton    onClick={() => setQuantity(opt.amount)} key={opt.amount} active={opt.active} amount={opt.amount} discount={opt.discount}/>
                        
                      ))}
                    </div>


    // <div className="grid grid-cols-3 gap-2">

    //   {pricingOptions.map(opt => (
    //     <button
    //       key={opt.amount}
    //       onClick={() => setQuantity(opt.amount)}
    //       className={`p-3 rounded-xl border transition
    //         ${quantity === opt.amount
    //           ? "bg-violet-600 text-white"
    //           : "bg-white dark:bg-slate-800"}
    //       `}
    //     >
    //       <div className="font-bold">{opt.amount}</div>
    //       <div className="text-xs">{opt.discount}</div>
    //     </button>
    //   ))}

    //</div>
  );
}

export {PricingGrid}