import AdminPanelLayout from "@/components/admin-panel/admin-panel-layout";
import { SiteHeader } from "@/components/site-header";


export default function DemoLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Le composant SiteHeader est toujours visible en haut */}
      <SiteHeader />
      {/* Le layout principal */}
      <AdminPanelLayout>
      <div style={{ backgroundColor: '', minHeight: '100vh' }}>
          {children}
        </div>
      </AdminPanelLayout>
    </>
  );
}
