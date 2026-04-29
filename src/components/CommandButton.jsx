import { Send } from 'lucide-react';
import { useState } from 'react';
import { useToastStore } from '../store/useToastStore';
import MotionButton from './MotionButton';
import OrderEmailModal from './OrderEmailModal';

export default function CommandButton({ product, compact = false }) {
  const [showEmailModal, setShowEmailModal] = useState(false);
  const pushToast = useToastStore((state) => state.pushToast);

  const handleOrderClick = () => {
    setShowEmailModal(true);
  };

  const handleEmailSubmit = (email) => {
    pushToast({
      title: 'Commande enregistrée',
      message: `Commande pour ${product.product_name} envoyée à ${email}`,
    });
  };

  return (
    <>
      <MotionButton
        type="button"
        onClick={handleOrderClick}
        className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-blue-400 px-3 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20"
      >
        <Send size={compact ? 14 : 16} aria-hidden="true" />
        {compact ? 'Commander' : 'Commander'}
      </MotionButton>

      {showEmailModal && (
        <OrderEmailModal
          product={product}
          onClose={() => setShowEmailModal(false)}
          onSubmit={handleEmailSubmit}
        />
      )}
    </>
  );
}
