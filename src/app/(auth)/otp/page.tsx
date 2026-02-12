// src/app/(auth)/otp/page.tsx
'use client';

import { useState, useEffect, KeyboardEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '../../../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { useToast } from '../../../hooks/use-toast';
import Link from 'next/link';
import { ArrowLeft, Loader2 } from 'lucide-react';

export default function OTPPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  
  const email = searchParams.get('email') || 'j***@gmail.com';
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isLoading, setIsLoading] = useState(false);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value !== '' && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleSubmit = async () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      toast({
        title: 'خطا',
        description: 'لطفاً کد ۶ رقمی را کامل وارد کنید',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: otpCode }),
      });

      if (response.ok) {
        toast({
          title: 'تایید شد',
          description: 'احراز هویت دو مرحله‌ای با موفقیت انجام شد',
        });
        router.push('/dashboard');
      } else {
        throw new Error('کد نامعتبر است');
      }
    } catch (error) {
      toast({
        title: 'خطا',
        description: 'کد وارد شده صحیح نیست',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setCanResend(false);
    setTimeLeft(30);
    setOtp(['', '', '', '', '', '']);
    
    try {
      await fetch('/api/auth/resend-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      
      toast({
        title: 'کد جدید ارسال شد',
        description: 'لطفاً صندوق ورودی خود را بررسی کنید',
      });
    } catch (error) {
      toast({
        title: 'خطا',
        description: 'ارسال مجدد کد با مشکل مواجه شد',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="flex justify-center mb-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 text-primary"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
          </div>
          <CardTitle className="text-2xl text-center">
            احراز هویت دو مرحله‌ای
          </CardTitle>
          <CardDescription className="text-center">
            کد ۶ رقمی ارسال شده به {email} را وارد کنید
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between gap-2 rtl:flex-row-reverse">
            {otp.map((digit, index) => (
              <div key={index} className="w-12">
                <Label htmlFor={`otp-${index}`} className="sr-only">
                  رقم {index + 1}
                </Label>
                <Input
                  id={`otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  value={digit}
                  onChange={(e: { target: { value: string; }; }) => handleChange(index, e.target.value)}
                  onKeyDown={(e: KeyboardEvent<Element>) => handleKeyDown(index, e)}
                  className="h-12 w-12 text-center text-lg"
                  disabled={isLoading}
                />
              </div>
            ))}
          </div>

          <div className="text-center text-sm">
            {timeLeft > 0 ? (
              <p className="text-muted-foreground">
                زمان باقی‌مانده: {String(Math.floor(timeLeft / 60)).padStart(2, '0')}:
                {String(timeLeft % 60).padStart(2, '0')}
              </p>
            ) : (
              <Button
                variant="link"
                onClick={handleResend}
                disabled={!canResend}
                className="text-primary"
              >
                ارسال مجدد کد
              </Button>
            )}
          </div>

          <Button
            onClick={handleSubmit}
            className="w-full"
            disabled={isLoading || otp.join('').length !== 6}
          >
            {isLoading && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
            تایید حساب
          </Button>

          <div className="text-center">
            <Link
              href="/login"
              className="inline-flex items-center text-sm text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="ml-2 h-4 w-4" />
              بازگشت به صفحه ورود
            </Link>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            امن توسط 3Logins
          </p>
        </CardContent>
      </Card>
    </div>
  );
}