import Sidebar from "./Sidebar";
import BackToTop from "./BackToTop";

export default function SidebarLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <Sidebar />
      <main className="main">
        {children}
        <BackToTop />
      </main>
    </div>
  );
}
