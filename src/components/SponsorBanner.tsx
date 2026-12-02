import { validateSponsorForPublication } from '../lib/sponsor-validation'
import type { Sponsor } from '../types'

interface SponsorBannerProps {
  sponsor: Sponsor
}

export default function SponsorBanner({
  sponsor,
}: SponsorBannerProps) {
  if (!validateSponsorForPublication(sponsor).valid) {
    return null
  }

  return (
    <aside className="listing-sponsor" aria-label="Sponsored business">
      <img src="/images/neighborhood-services-banner.svg" alt="" width={288} height={108} loading="lazy" />
      <div>
        <p id="listing-sponsor-disclosure">Sponsored Advertisement</p>
        <h2>{sponsor.businessName}</h2>
        <p>{sponsor.message}</p>
      </div>
      <a href={sponsor.websiteUrl} aria-describedby="listing-sponsor-disclosure">
        Visit {sponsor.businessName}
      </a>
    </aside>
  )
}
