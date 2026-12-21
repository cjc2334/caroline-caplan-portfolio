import type { Metadata } from "next";
import SidebarLayout from "@/components/SidebarLayout";
import SocialIcons from "@/components/SocialIcons";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <SidebarLayout>
      <article className="page">
        <header className="page-header">
          <h1 className="page-title-text">CONTACT</h1>
        </header>
        <div className="modules">
          <SocialIcons />
          <ContactForm />
        </div>
      </article>
    </SidebarLayout>
  );
}
