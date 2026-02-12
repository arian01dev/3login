// src/app/(dashboard)/trading/page.tsx
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { OrderBook } from '@/src/components/trading/order-book';
import { TradingChart } from '@/src/components/trading/trading-chart';
import { OrderForm } from '@/src/components/trading/order-form';
import { PositionsTable } from '@/src/components/trading/positions-table';

export default function TradingPage() {
  const [selectedPair, setSelectedPair] = useState('BTC/USDT');
  
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold">{selectedPair}</h1>
            <p className="text-sm text-muted-foreground">PERP Bitcoin</p>
          </div>
          <div className="border-r h-8" />
          <div>
            <div className="text-2xl font-bold">$42,150.20</div>
            <div className="flex items-center gap-2">
              <Badge variant="default" className="bg-green-600">
                +2.45%
              </Badge>
              <span className="text-sm text-muted-foreground">Mark Price</span>
            </div>
          </div>
          <div className="border-r h-8" />
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">24h Change</p>
            <p className="text-sm font-medium text-green-600">+2.45%</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">24h High</p>
            <p className="text-sm font-medium">$43,200.00</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">24h Low</p>
            <p className="text-sm font-medium">$40,500.00</p>
          </div>
        </div>
      </div>

      {/* Chart and Order Book */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Tabs defaultValue="1H">
                  <TabsList>
                    <TabsTrigger value="1m">1m</TabsTrigger>
                    <TabsTrigger value="5m">5m</TabsTrigger>
                    <TabsTrigger value="15m">15m</TabsTrigger>
                    <TabsTrigger value="1H">1H</TabsTrigger>
                    <TabsTrigger value="4H">4H</TabsTrigger>
                    <TabsTrigger value="D">D</TabsTrigger>
                  </TabsList>
                </Tabs>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">Indicators</Button>
                  <Button variant="outline" size="sm">Trades View</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <TradingChart symbol={selectedPair} />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <OrderBook symbol={selectedPair} />
        </div>
      </div>

      {/* Order Form and Positions */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-1">
          <OrderForm symbol={selectedPair} />
        </div>
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Tabs defaultValue="positions">
                  <TabsList>
                    <TabsTrigger value="positions">پوزیشن‌ها (۲)</TabsTrigger>
                    <TabsTrigger value="open-orders">سفارشات باز (۴)</TabsTrigger>
                    <TabsTrigger value="order-history">تاریخچه سفارشات</TabsTrigger>
                    <TabsTrigger value="transaction-history">تاریخچه تراکنش‌ها</TabsTrigger>
                    <TabsTrigger value="assets">دارایی‌ها</TabsTrigger>
                  </TabsList>
                </Tabs>
                <Button variant="ghost" size="sm">
                  مخفی کردن سایر جفت‌ها
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <PositionsTable />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}