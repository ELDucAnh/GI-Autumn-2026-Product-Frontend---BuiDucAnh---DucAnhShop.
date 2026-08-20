import { Loader2 } from 'lucide-react';

export const LoadingSpinner = ({ className = "w-8 h-8", text = "Đang tải..." }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 w-full">
      <Loader2 className={`animate-spin text-black mb-4 ${className}`} />
      <span className="text-sm text-gray-text font-inter uppercase tracking-widest">{text}</span>
    </div>
  );
};
