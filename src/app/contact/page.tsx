import type { Metadata } from "next";
import { Mail, ArrowUpRight, Info } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { ShareButton } from "@/components/layout/ShareButton";
import {
  FacebookIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/ui/SocialIcons";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Suraj Digital via WhatsApp (+977 9703022143), email (surazdigital@gmail.com), Facebook, or TikTok to discuss website development and digital solutions in Nepal.",
  path: "/contact",
  keywords: [
    "contact Suraj Digital",
    "website inquiry Nepal",
    "web developer WhatsApp Nepal",
  ],
});

const contactChannels = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: siteConfig.whatsappDisplay,
    description: "Fastest way to start a conversation about your project.",
    href: buildWhatsAppUrl(siteConfig.defaultWhatsappMessage),
    external: true,
    accent: "bg-whatsapp/12 text-whatsapp",
    icon: WhatsAppIcon,
  },
  {
    id: "email",
    label: "Email",
    value: siteConfig.email,
    description: "Send detailed project requirements or general questions.",
    href: `mailto:${siteConfig.email}`,
    external: false,
    accent: "bg-navy/8 text-navy",
    icon: Mail,
  },
  {
    id: "facebook",
    label: "Facebook",
    value: siteConfig.social.facebookHandle,
    description: "Follow updates and connect with Suraj Digital on Facebook.",
    href: siteConfig.social.facebook,
    external: true,
    accent: "bg-teal-soft text-teal",
    icon: FacebookIcon,
  },
  {
    id: "tiktok",
    label: "TikTok",
    value: siteConfig.social.tiktokHandle,
    description: "Check out short-form updates on TikTok.",
    href: siteConfig.social.tiktok,
    external: true,
    accent: "bg-gold-soft text-navy",
    icon: TikTokIcon,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Get in Touch"
        title="Let’s Discuss Your Website or Digital Project"
        description="Reach out directly through WhatsApp, email, or social media—or use the form below to prepare a prefilled WhatsApp inquiry message."
        breadcrumbLabel="Contact"
        actions={<ShareButton title="Contact Suraj Digital" path="/contact" />}
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left: Official Contact Details */}
            <div className="space-y-4 lg:col-span-5">
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-navy">
                  Official Contact Channels
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Use any of the verified contact details below to connect with{" "}
                  {siteConfig.name}.
                </p>

                <div className="mt-6 space-y-3.5">
                  {contactChannels.map((channel) => {
                    const Icon = channel.icon;
                    return (
                      <a
                        key={channel.id}
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={
                          channel.external ? "noopener noreferrer" : undefined
                        }
                        className="group flex items-start gap-4 rounded-2xl border border-border bg-surface/60 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-white hover:shadow-md hover:shadow-navy/[0.05]"
                      >
                        <span
                          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${channel.accent}`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-display text-sm font-bold uppercase tracking-wider text-muted">
                              {channel.label}
                            </p>
                            <ArrowUpRight
                              className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-navy"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-0.5 break-all font-display text-base font-bold text-navy">
                            {channel.value}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            {channel.description}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>

                {/* Direct WhatsApp highlight box */}
                <div className="mt-6 rounded-2xl bg-navy p-6 text-white shadow-lg shadow-navy/12">
                  <h3 className="font-display text-lg font-bold text-white">
                    Prefer a Direct Chat?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Open WhatsApp immediately with a simple greeting message to
                    begin discussing your requirements.
                  </p>
                  <a
                    href={buildWhatsAppUrl(siteConfig.defaultWhatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Open WhatsApp ({siteConfig.whatsappDisplay})</span>
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right: WhatsApp Inquiry Form */}
            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <div className="rounded-3xl border border-border bg-surface/50 p-6 shadow-sm sm:p-10">
                  <div className="mb-7 border-b border-border pb-6">
                    <h2 className="font-display text-2xl font-bold text-navy">
                      Send an Inquiry via WhatsApp
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Fill out the form below. When you submit, WhatsApp opens
                      with a structured, prefilled message ready for you to
                      review and send manually.
                    </p>
                  </div>

                  <ContactForm />

                  <div className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed text-muted">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                      aria-hidden="true"
                    />
                    <p>
                      This website is frontend-only and does not store your form
                      entries in any database or send them to third-party email
                      processors.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
