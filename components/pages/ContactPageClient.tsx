"use client";

import { useI18n } from "@/lib/i18n/I18nContext";
import { ArrowUpRight, Facebook, Github, Mail } from "lucide-react";

export default function ContactPageClient() {
  const { t } = useI18n();

  const contactMethods = [
    {
      icon: Github,
      title: t("contact.githubTitle"),
      description: t("contact.githubDescription"),
      href: t("contact.githubUrl"),
      action: t("contact.viewOnGithub"),
      external: true,
      detail: "github.com/bihv/subtitle-translate-web-v2",
      primary: false,
    },
    {
      icon: Mail,
      title: t("contact.emailTitle"),
      description: t("contact.emailDescription"),
      href: `mailto:${t("contact.emailAddress")}`,
      action: t("contact.sendEmail"),
      external: false,
      detail: t("contact.emailAddress"),
      primary: true,
    },
    {
      icon: Facebook,
      title: t("contact.facebookTitle"),
      description: t("contact.facebookDescription"),
      href: t("contact.facebookUrl"),
      action: t("contact.visitPage"),
      external: true,
      detail: "facebook.com",
      primary: false,
    },
  ];

  return (
    <div className="container max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-12">
      <div className="border-b border-border pb-6 mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {t("contact.title")}
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-1.5 max-w-2xl">
          {t("contact.heroDescription")}
        </p>
      </div>

      <section className="mb-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {contactMethods.map((method) => {
            const Icon = method.icon;
            return (
              <div
                key={method.title}
                className="min-w-0 flex flex-col rounded-xl bg-card border border-border p-5 transition-colors duration-150 hover:border-foreground/20"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className={
                      method.primary
                        ? "inline-flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0"
                        : "inline-flex items-center justify-center w-9 h-9 rounded-lg bg-muted text-foreground border border-border shrink-0"
                    }
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display text-base font-semibold text-foreground leading-tight">
                      {method.title}
                    </h2>
                    <p className="font-mono text-xs text-muted-foreground truncate mt-0.5">
                      {method.detail}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                  {method.description}
                </p>

                <a
                  href={method.href}
                  {...(method.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={
                    method.primary
                      ? "inline-flex items-center justify-center gap-1.5 w-full h-9 px-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2"
                      : "inline-flex items-center justify-center gap-1.5 w-full h-9 px-3 rounded-lg bg-background text-foreground border border-border hover:bg-accent hover:text-accent-foreground text-sm font-medium cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2"
                  }
                >
                  <span>{method.action}</span>
                  {method.external && (
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                </a>
              </div>
            );
          })}
        </div>
      </section>

      <div className="rounded-xl bg-card border border-border p-5">
        <h2 className="font-display text-base font-semibold text-foreground mb-1">
          {t("contact.feedbackTitle")}
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {t("contact.feedbackDescription")}
        </p>
      </div>
    </div>
  );
}
