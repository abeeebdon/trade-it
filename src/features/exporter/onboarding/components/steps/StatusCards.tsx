import type { ReactNode } from 'react';

export function NoticeCard({ children }: { children: ReactNode }) {
  return (
    <article className="helix-card p-5 border-[#C9922A]/30 bg-[#C9922A]/5">
      <div className="text-[13px] text-muted leading-relaxed">{children}</div>
    </article>
  );
}

export function UnderReviewCard() {
  return (
    <NoticeCard>
      <b>Documents submitted.</b> JompShop and Anchor are reviewing your
      submission. You will be notified once approved. This typically takes 1–2
      business days.
    </NoticeCard>
  );
}

export function AwaitingKycCard() {
  return (
    <NoticeCard>
      <b>Kindly complete your KYC/KYB documents.</b> JompShop will then review
      your submission. You will be notified once approved, this typically takes
      1–2 business days.
    </NoticeCard>
  );
}
