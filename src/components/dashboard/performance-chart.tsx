// src/components/dashboard/performance-chart.tsx
'use client';

export function PerformanceChart() {
  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
      <div className="flex flex-row items-center justify-between pb-4">
        <h3 className="text-lg font-semibold">عملکرد ربات‌ها</h3>
        <div className="flex items-center gap-2">
          <button className="px-2 py-1 text-xs border rounded-md hover:bg-gray-100">1H</button>
          <button className="px-2 py-1 text-xs border rounded-md hover:bg-gray-100">4H</button>
          <button className="px-2 py-1 text-xs bg-primary text-white rounded-md">1D</button>
          <button className="px-2 py-1 text-xs border rounded-md hover:bg-gray-100">1W</button>
        </div>
      </div>
      <div className="h-[300px] w-full bg-gray-50 rounded-md flex items-center justify-center text-gray-500">
        نمودار عملکرد در این قسمت نمایش داده می‌شود
      </div>
    </div>
  );
}