"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { LoginForm } from '@/components/LoginForm';
import Link from 'next/link';

export default function LoginPage() {
  const { appUser, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && appUser) {
      if (appUser.role === 'admin') {
        router.push('/admin');
      } else if (appUser.role === 'repres' || appUser.role === 'customer') {
        router.push('/store');
      }
    }
  }, [appUser, isLoading, router]);

  if (isLoading || appUser) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="text-muted-foreground">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-secondary p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="font-headline text-4xl font-bold text-primary">
            Market Online
          </h1>
          <p className="mt-2 text-muted-foreground">
            تسجيل الدخول للمتابعة
          </p>
        </div>
        <LoginForm />
        <div className="mt-8 text-center">
            <Link href="/deploy" className="text-sm text-muted-foreground underline hover:text-primary">
                كيف يمكنني نشر هذا التطبيق ومشاركته؟
            </Link>
        </div>
      </div>
    </main>
  );
}
