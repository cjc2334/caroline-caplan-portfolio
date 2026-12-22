import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/content/site";
import { withBase } from "@/lib/withBase";
import SidebarLayout from "@/components/SidebarLayout";

export const metadata: Metadata = { title: "My Work" };

export default function WorkPage() {
  return (
    <SidebarLayout backToTop={false}>
      <section className="project-covers">
        {projects.map((p) => (
          <Link key={p.slug} href={`/${p.slug}`} className="project-cover">
            <div className="cover-image">
              <Image
                src={withBase(p.cover)}
                alt=""
                width={900}
                height={900}
                sizes="(max-width: 540px) 100vw, (max-width: 768px) 50vw, 33vw"
              />
            </div>
            <div className="cover-title">{p.title}</div>
          </Link>
        ))}
      </section>
    </SidebarLayout>
  );
}
