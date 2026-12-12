import { LOCALES, type Locale } from './i18n/locales'

interface HeadProps {
  locale: Locale
  /** Adresse du site, sans barre finale. */
  siteUrl: string
}

/** Balises `<head>` propres à une langue, rendues au build uniquement. */
export function Head({ locale, siteUrl }: HeadProps) {
  const { path, ogLocale, ogImage, content } = LOCALES[locale]
  const { owner, profiles, meta } = content
  const url = siteUrl + path
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: owner,
    jobTitle: meta.jobTitle,
    url,
    knowsAbout: meta.knowsAbout,
    sameAs: [profiles.linkedin.href, profiles.github.href],
  }

  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={url} />
      {Object.entries(LOCALES).map(([lang, { path }]) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={siteUrl + path} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={siteUrl + LOCALES.fr.path} />

      {/* Aperçu de partage (LinkedIn, Slack, X…) */}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={ogLocale} />
      {Object.values(LOCALES)
        .filter((other) => other.ogLocale !== ogLocale)
        .map((other) => (
          <meta key={other.ogLocale} property="og:locale:alternate" content={other.ogLocale} />
        ))}
      <meta property="og:site_name" content={owner} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.shareDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={siteUrl + ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={meta.imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
    </>
  )
}
