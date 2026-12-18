import type { CSSProperties, ReactNode } from 'react';
import { Bricolage_Grotesque, Hanken_Grotesk } from 'next/font/google';
import Image from 'next/image';
import { ProductArt, StageIcon, themeFor } from '@/components/ProductArt';
import type { Product } from '@/lib/firebase';
import { buildTraceabilityRecord, type Facility, type Licence, type Stage } from '@/lib/traceability';

const display = Bricolage_Grotesque({ subsets: ['latin'] });
const body = Hanken_Grotesk({ subsets: ['latin'] });

interface ProductDisplayProps {
  product: Product;
}

const LINKS = [
  { label: 'anveshan.farm', href: 'https://www.anveshan.farm' },
  { label: 'Instagram', href: 'https://www.instagram.com/anveshan.farms/' },
  { label: 'Facebook', href: 'https://www.facebook.com/anveshan.farm/' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCWfwcdRN7z7F394JWWtO53A' },
];

function formatDate(iso: string | undefined): string | null {
  const date = new Date(iso ?? '');
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
}

function Section({ title, stage, children }: { title: string; stage?: Stage; children: ReactNode }) {
  return (
    <section>
      <div className="mb-2 flex items-center gap-2.5">
        {stage && <StageIcon stage={stage} className="size-[38px]" />}
        <h2 className={`${display.className} text-[19px] font-bold tracking-[-0.01em] text-[#173f33]`}>{title}</h2>
      </div>
      <div className="space-y-2.5">{children}</div>
    </section>
  );
}

function Fields({ children }: { children: ReactNode }) {
  return (
    <dl className="divide-y divide-[#c4d1cb] overflow-hidden rounded-xl border-[1.5px] border-[#173f33]">{children}</dl>
  );
}

function Field({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_minmax(0,1fr)] sm:grid-cols-[9rem_minmax(0,1fr)]">
      <dt className="bg-[var(--tint)] px-3 py-2.5 text-sm leading-6 text-[#3b4a44]">{label}</dt>
      <dd className="px-3.5 py-2.5 text-[15px] leading-6 break-words">{children}</dd>
    </div>
  );
}

function LicenceField({ licence }: { licence: Licence }) {
  return (
    <Field
      label={
        licence.isFssai ? (
          <Image src="/fssai-logo.png" alt="FSSAI licence number" width={48} height={24} className="mt-0.5 h-5 w-auto" />
        ) : (
          'Licence no.'
        )
      }
    >
      <span className="font-semibold tabular-nums">{licence.value}</span>
    </Field>
  );
}

function FacilityFields({ facility }: { facility: Facility }) {
  return (
    <Fields>
      <Field label={facility.letter ? `Facility ${facility.letter}` : 'Company'}>
        <span className="font-semibold">{facility.name}</span>
      </Field>
      {facility.address && <Field label="Address">{facility.address}</Field>}
      {facility.licences.map((licence) => (
        <LicenceField key={licence.value} licence={licence} />
      ))}
    </Fields>
  );
}

export default function ProductDisplay({ product }: ProductDisplayProps) {
  const { roles, otherLicences } = buildTraceabilityRecord(product);
  const theme = themeFor(product);
  const updated = formatDate(product.updatedAt);
  // "Others" customer ke liye kuch batata nahi; aur variant me kabhi sirf "1" jaisa
  // value hota hai, isliye unit (g, kg, ml...) hone par hi pack size dikhate hain.
  const category = theme.label ?? (product.category !== 'Others' ? product.category : null);
  const packSize = /\d\s*(?:g|gm|kg|ml|l|ltr)\b/i.test(product.variant ?? '') ? product.variant : null;

  return (
    <div
      className={`${body.className} flex min-h-screen flex-col bg-white text-[#1a2924]`}
      style={{ '--tint': theme.tint } as CSSProperties}
    >
      <header className="relative px-5 pt-5 pb-11 text-[#173f33] sm:px-8 sm:pt-7" style={{ background: theme.hero }}>
        <Image
          src="/anveshan-logo.png"
          alt="Anveshan"
          width={180}
          height={36}
          className="h-[27px] w-auto sm:h-8"
          priority
        />
        <div className="mt-6 min-h-[5.5rem] pr-[7.25rem] sm:pr-36">
          <h1
            className={`${display.className} text-[clamp(1.625rem,8.7vw,2.125rem)] leading-[1.05] font-bold tracking-[-0.025em] text-balance break-words sm:text-[2.5rem]`}
          >
            {product.productName}
          </h1>
          <p className="mt-2.5 text-[15px] font-medium">Product traceability record</p>
        </div>
        <svg
          viewBox="0 0 390 26"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-[26px] w-full"
        >
          <path d="M0 26V14C50 -2 95 2 150 13S255 28 310 14 370 4 390 9V26Z" fill="#fff" />
        </svg>
        <ProductArt theme={theme} className="absolute right-4 bottom-2 w-[6.75rem] sm:right-8 sm:w-[7.5rem] lg:right-16" />
      </header>

      <main className="flex-1 px-4 pt-4 pb-7 sm:px-8 sm:pb-10">
        <Fields>
          {category && <Field label="Category">{category}</Field>}
          {packSize && <Field label="Pack size">{packSize}</Field>}
          <Field label="Batch and dates">Printed on your pack</Field>
        </Fields>

        {/* Phone pe ek ke neeche ek; badi screen pe jitni jagah ho utne columns. */}
        <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,22rem),1fr))] gap-x-6 gap-y-6 empty:hidden">
          {roles.map((role) => (
            <Section key={role.title} title={role.title} stage={role.stage}>
              {role.facilities.map((facility, i) => (
                <FacilityFields key={i} facility={facility} />
              ))}
            </Section>
          ))}

          {otherLicences.length > 0 && (
            <Section title={roles.length > 0 ? 'Other licence on record' : 'Licence'}>
              <Fields>
                {otherLicences.map((licence) => (
                  <LicenceField key={licence.value} licence={licence} />
                ))}
              </Fields>
            </Section>
          )}
        </div>

        {roles.length === 0 && (
          <p className="mt-6 text-[15px] leading-6">
            The manufacturer and packer details for this product have not been added yet.
          </p>
        )}
      </main>

      <footer className="bg-[#173f33] px-5 pt-3 pb-5 text-sm text-[#d5e6df] sm:px-8">
        <nav aria-label="Anveshan links" className="flex flex-wrap gap-x-5">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 underline decoration-[#d5e6df]/50 underline-offset-4 hover:decoration-[#d5e6df]"
            >
              {link.label}
            </a>
          ))}
        </nav>
        {updated && (
          <p className="mt-1 text-[#a9c4ba]">
            Record updated <time dateTime={product.updatedAt}>{updated}</time>
          </p>
        )}
      </footer>
    </div>
  );
}
