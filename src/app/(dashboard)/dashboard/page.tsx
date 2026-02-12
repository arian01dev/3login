// src/app/(dashboard)/dashboard/page.tsx
import { Metadata } from 'next';
import { StatsCards } from '@/src/components/dashboard/stats-cards';
import { BotsList } from '@/src/components/dashboard/bots-list';
import { PerformanceChart } from '@/src/components/dashboard/performance-chart';
import { UpgradeCard } from '@/src/components/dashboard/upgrade-card';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'داشبورد | 3Logins',
  description: 'مدیریت ربات‌های معاملاتی',
};

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">داشبورد</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">
            به‌روزرسانی لحظه‌ای هر ۳۰ ثانیه
          </span>
        </div>
      </div>

      <StatsCards />
      
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
        <div className="lg:col-span-5">
          <PerformanceChart />
        </div>
        <div className="lg:col-span-2">
          <UpgradeCard />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">همه ربات‌ها</h3>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">در حال اجرا</Button>
            <Button variant="outline" size="sm">متوقف شده</Button>
            <Button variant="outline" size="sm">فیلتر</Button>
          </div>
        </div>
        
        <BotsList />
      </div>
    </div>
  );
}