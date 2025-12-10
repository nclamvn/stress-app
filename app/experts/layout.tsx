import { AppShell } from '@/components/layout';

export default function ExpertsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
