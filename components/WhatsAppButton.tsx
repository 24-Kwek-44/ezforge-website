import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const handleClick = () => {
    const message = encodeURIComponent(
      'Hi EzForge, I have a project idea and would like a quote.'
    );
    // Replace with actual phone number
    window.open(`https://wa.me/60133603432?text=${message}`, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-40 w-16 h-16 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 transition-transform duration-200 flex items-center justify-center"
      aria-label="Contact us on WhatsApp"
      style={{
        boxShadow: '0 4px 12px rgba(37, 211, 102, 0.4)',
      }}
    >
      <MessageCircle size={28} />
    </button>
  );
}
