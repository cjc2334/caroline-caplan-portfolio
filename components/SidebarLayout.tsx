import Sidebar from "./Sidebar";
import BackToTop from "./BackToTop";

export default function SidebarLayout({
  children,
  backToTop = true,
}: {
  children: React.ReactNode;
  backToTop?: boolean;
}) {
  return (
    <div className="site">
      <Sidebar />
      <main className="main">
        {children}
        {backToTop && <BackToTop />}
      </main>
    </div>
  );
}
