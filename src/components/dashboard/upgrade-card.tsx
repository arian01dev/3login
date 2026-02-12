// src/components/dashboard/upgrade-card.tsx
'use client';

export function UpgradeCard() {
  return (
    <div className="rounded-lg border bg-gradient-to-br from-blue-50 to-indigo-50 p-6 shadow-sm">
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">ارتقا پلن</h3>
          <p className="text-sm text-gray-600">
            ربات‌های نامحدود و کارمزد کمتر با پلن پریمیوم
          </p>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            <span>ربات‌های نامحدود</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            <span>کارمزد ۵۰٪ کمتر</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            <span>پشتیبانی VIP</span>
          </div>
        </div>

        <button className="w-full bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">
          مشاهده پلن‌ها
        </button>

        <p className="text-xs text-center text-gray-500">
          با ۲۰٪ تخفیف ویژه سالانه
        </p>
      </div>
    </div>
  );
}