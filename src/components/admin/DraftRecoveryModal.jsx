import { AlertTriangle, RefreshCw, Trash2, X } from 'lucide-react';
import Button from '../ui/Button';

export default function DraftRecoveryModal({ draft, onRecover, onDiscard, onClose }) {
  if (!draft) return null;

  const savedAt = draft.savedAt ? new Date(draft.savedAt).toLocaleString('fa-IR') : 'نامشخص';

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-fade-up">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
            <AlertTriangle size={24} />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-1">پیش‌نویس قبلی پیدا شد!</h3>
            <p className="text-sm text-gray-600">
              یک پیش‌نویس ذخیره‌شده از {savedAt} وجود دارد. آیا می‌خواهید آن را بازیابی کنید؟
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        {draft.title && (
          <div className="bg-gray-50 rounded-lg p-3 mb-4 border border-gray-100">
            <div className="text-xs text-gray-500 mb-1">عنوان پیش‌نویس:</div>
            <div className="text-sm font-semibold text-gray-800">{draft.title}</div>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <Button onClick={onRecover} variant="primary" className="w-full">
            <RefreshCw size={16} />
            بازیابی پیش‌نویس
          </Button>
          <Button onClick={onDiscard} variant="secondary" className="w-full">
            <Trash2 size={16} />
            حذف پیش‌نویس و شروع فرم خالی
          </Button>
        </div>

        <p className="text-[11px] text-gray-400 text-center mt-3">
          اگر بازیابی کنید، محتوای ذخیره‌شده جایگزین فرم فعلی می‌شود.
        </p>
      </div>
    </div>
  );
}