import { AppShell } from '@/components/layout';

export default function MissionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
