import type { Sponsor } from '../types'

interface SponsorBannerProps {
  sponsor: Sponsor
}

export default function SponsorBanner({ sponsor }: SponsorBannerProps) {
  return (
    <aside className="listing-sponsor" aria-label="Sponsored business">
      <div>
        <p id="listing-sponsor-disclosure">Sponsored</p>
        <h2>{sponsor.businessName}</h2>
        <p>{sponsor.message}</p>
      </div>
      <a href={sponsor.websiteUrl} aria-describedby="listing-sponsor-disclosure">
        Visit {sponsor.businessName}
      </a>
    </aside>
  )
}
