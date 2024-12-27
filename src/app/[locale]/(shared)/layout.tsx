import MainLayout from "@/components/MainLayout/MainLayout";

export default async function LocaleLayout({ children }: { children: React.ReactNode; }) {
  return (
    <MainLayout>
      {children}
    </MainLayout>
  );
}
