import { useCheckout } from "../../context/CheckoutContext";


 function QuantitySelector() {
  const { quantity, setQuantity } = useCheckout();

  const increase = () => setQuantity(q => Math.min(q + 1, 100));
  const decrease = () => setQuantity(q => Math.max(q - 1, 1));

  return (
    <div className="flex items-center gap-3">

      <button
        onClick={decrease}
        className="w-10 h-10 rounded-lg bg-violet-100"
      >
        -
      </button>

      <input
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="w-full text-center text-2xl font-bold bg-transparent"
      />

      <button
        onClick={increase}
        className="w-10 h-10 rounded-lg bg-violet-100"
      >
        +
      </button>

    </div>
  );
}

export {QuantitySelector}