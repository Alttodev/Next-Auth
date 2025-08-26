import { ShoppingCart } from "lucide-react";

export default function CartCountWidget({ cartCount }) {
  
    
  return (
    <div className="relative">
      <ShoppingCart className="w-6 h-6" />
      {cartCount > 0 && (
        <span className="absolute -top-4 -right-2 bg-white text-black text-xs rounded-full w-5 h-5 flex items-center justify-center">
          {cartCount}
        </span>
      )}
    </div>
  );
}
