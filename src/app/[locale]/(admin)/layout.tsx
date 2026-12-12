import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Studio Admin Console',
  robots: {
    index: false,
    follow: false,
  },
};

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] font-body">
      {children}
    </div>
  );
}
