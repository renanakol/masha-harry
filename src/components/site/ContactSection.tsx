import { EnvelopeIcon, FacebookIcon, GlobeIcon, InstagramIcon, MapMarkerAltIcon, PhoneAltIcon, WhatsappIcon } from "./SiteIcons";
import { Note } from "./Paper";
import { closing, contact, contactSection as c } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { WhatsAppCta } from "./WhatsAppCta";
import { SectionTitle } from "./SectionTitle";

/**
 * The end of the home page: the closing invitation ("מה הייתם רוצים שיראה
 * אחרת…") with a button straight to Masha's WhatsApp, then the contact
 * details and social links, beside her photo – in the old site's colors.
 */
export function ContactSection() {
  const details = [
    { icon: GlobeIcon, label: contact.site, href: "/" },
    { icon: PhoneAltIcon, label: contact.phone, href: contact.phoneHref, ltr: true },
    { icon: EnvelopeIcon, label: contact.email, href: `mailto:${contact.email}`, ltr: true },
    { icon: MapMarkerAltIcon, label: contact.location },
  ];
  const socials = [
    { icon: FacebookIcon, label: "Facebook", href: contact.facebook, tone: "bg-peach" },
    { icon: InstagramIcon, label: "Instagram", href: contact.instagram, tone: "bg-coral" },
    { icon: WhatsappIcon, label: "Whatsapp", href: contact.whatsapp, tone: "bg-sage" },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-tan py-14 md:py-28">
      <div className="container grid items-center gap-12 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
        <div className="text-center md:text-right">
          <SectionTitle id="contact-title" className="text-balance text-[clamp(2.25rem,4.4vw,3.75rem)]">{closing.title}</SectionTitle>
          <div className="reveal mt-6 space-y-1 text-[17px] leading-relaxed text-foreground/85 md:text-xl">
            {closing.paragraphs.map((p) => (
              <p key={p} className="text-pretty">{noOrphan(p)}</p>
            ))}
          </div>
          <div className="reveal mt-6 flex flex-col items-center gap-4 md:items-start sm:flex-row sm:items-center sm:gap-8">
            <p className="font-hand text-[1.75rem] leading-snug md:text-[2rem]">{noOrphan(closing.invite)}</p>
            <WhatsAppCta label={closing.cta} size="lg" className="bg-cream px-10 text-lg text-black hover:bg-white" />
          </div>

          <div className="reveal mt-8 grid grid-cols-[1fr_auto] items-center gap-6 border-t-2 border-foreground/80 pt-8 md:grid-cols-2 md:gap-8">
            <ul className="space-y-3 text-right text-[15px] md:text-[16px]">
              {details.map(({ icon: Icon, label, href, ltr }) => (
                <li key={label} className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0 text-foreground" />
                  {href ? (
                    <a href={href} dir={ltr ? "ltr" : undefined} className="hover:text-rose-deep">
                      {label}
                    </a>
                  ) : (
                    <span>{label}</span>
                  )}
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-center">
              <p className="whitespace-nowrap font-hand text-3xl" dir="ltr">{c.social}</p>
              <ul className="mt-3 flex justify-center gap-3">
                {socials.map(({ icon: Icon, label, href, tone }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={`flex h-11 w-11 items-center justify-center rounded-full border-2 border-peach text-foreground shadow-sm transition-opacity hover:opacity-80 ${tone}`}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {/* phones: her photo small, beside the details */}
            <img src="/img/contact.webp" alt="" width={768} height={1152} loading="lazy" className="row-span-2 row-start-1 col-start-2 aspect-[3/4] w-28 border-[3px] border-foreground/75 object-cover md:hidden" />
          </div>
        </div>

        {/* Masha's photo as a taped print */}
        <div className="reveal relative mx-auto hidden w-full max-w-sm md:block">
          <Note tilt={0} className="border-[3px] border-foreground/75 bg-transparent p-0 shadow-none">
            <img src="/img/contact.webp" alt="מאשה מחייכת" width={768} height={1152} loading="lazy" className="aspect-[3/4] w-full object-cover" />
          </Note>
        </div>
      </div>
    </section>
  );
}
