// src/components/dashboard/bots-list.tsx
import { Card } from '../../../../components/ui/card';
import { Badge } from '../../../../components/ui/badge';
import { Progress } from '../../../../components/ui/progress';
import { Button } from '../../../../components/ui/button';
import { Play, Pause, MoreHorizontal } from 'lucide-react';

const bots = [
  {
    id: 1,
    name: 'DCA Strategy',
    pair: 'BTC/USDT',
    status: 'running',
    investment: 1200,
    profit: 250.23,
    profitPercentage: 20.85,
    currentValue: 1450.23,
    exchange: 'Binance',
  },
  {
    id: 2,
    name: 'ETH',
    pair: 'ETH/USDT',
    status: 'running',
    investment: 5000,
    profit: 1120.50,
    profitPercentage: 22.41,
    currentValue: 6120.50,
    exchange: 'Bybit',
  },
  {
    id: 3,
    name: 'SOL',
    pair: 'SOL/USDT',
    status: 'running',
    investment: 800,
    profit: -39.60,
    profitPercentage: -4.95,
    currentValue: 760.40,
    exchange: 'Kucoin',
  },
  {
    id: 4,
    name: 'Smart Rebalance',
    pair: 'XRP/USDT',
    status: 'running',
    investment: 2000,
    profit: 5.10,
    profitPercentage: 0.255,
    currentValue: 2005.10,
    exchange: 'Coinbase',
  },
];

export function BotsList() {
  return (
    <div className="space-y-4">
      {bots.map((bot) => (
        <Card key={bot.id} className="p-6">
          <div className="flex items-start justify-between">
            <div className="space-y-4 flex-1">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{bot.name}</h4>
                    <span className="text-sm text-muted-foreground">
                      {bot.pair}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="default" className="bg-green-600">
                      در حال اجرا
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {bot.exchange}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Play className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Pause className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">سرمایه</p>
                  <p className="text-lg font-semibold">
                    ${bot.investment.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">سود/زیان</p>
                  <p className={`text-lg font-semibold ${
                    bot.profit >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {bot.profit >= 0 ? '+' : ''}{bot.profit.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">ارزش فعلی</p>
                  <p className="text-lg font-semibold">
                    ${bot.currentValue.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">ROI</p>
                  <p className={`text-lg font-semibold ${
                    bot.profitPercentage >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {bot.profitPercentage >= 0 ? '+' : ''}
                    {bot.profitPercentage.toFixed(2)}%
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <Progress 
                    value={50} 
                    className="h-2"
                  />
                </div>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}