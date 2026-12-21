import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { withBase } from "@/lib/withBase";
import SocialIcons from "@/components/SocialIcons";

// The home page and /about are the same centered "splash" page,
// matching the original site.
export default function AboutPage() {
  return (
    <section className="splash">
      <div className="splash-inner">
        <h1 className="splash-title">ABOUT</h1>
        <p className="splash-text">{site.bio}</p>
        <Image
          className="headshot"
          src={withBase(site.headshot)}
          alt={`Portrait of ${site.name}`}
          width={800}
          height={800}
          priority
        />
        <div className="splash-buttons">
          <Link className="button" href="/work">View my work</Link>
          <Link className="button" href="/contact">Contact me</Link>
          <a className="button" href={site.resume} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </div>
        <SocialIcons />
      </div>
    </section>
  );
}
