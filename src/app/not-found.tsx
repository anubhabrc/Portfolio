import Link from 'next/link';
import PageHeading from '@/components/page-heading';
import SiteFrame from '@/components/site-frame';

export default function NotFound() {
  return (
    <SiteFrame>
      <div className="content-column inner-page">
        <PageHeading title="Page not found">
          <p>This page doesn&apos;t exist or has moved.</p>
        </PageHeading>
        <Link className="outline-button" href="/" data-sound="interaction.tap">
          Back to home
        </Link>
      </div>
    </SiteFrame>
  );
}
