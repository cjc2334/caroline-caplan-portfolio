import type { Metadata } from "next";
import SidebarLayout from "@/components/SidebarLayout";
import SocialIcons from "@/components/SocialIcons";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <SidebarLayout backToTop={false}>
      <article className="page">
        <header className="page-header">
          <h1 className="page-title-text">CONTACT</h1>
        </header>
        <div className="modules">
          <SocialIcons />
          <a className="contact-email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
      </article>
    </SidebarLayout>
  );
}
