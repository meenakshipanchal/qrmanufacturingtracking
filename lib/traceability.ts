import type { Product } from './firebase';

export interface Licence {
  value: string;
  // false = FSSAI ka number nahi hai (jaise Amlaprash ka Ayurvedic "RJ 846 -AYU"),
  // isliye uske saath FSSAI logo nahi dikhana.
  isFssai: boolean;
}

export interface Facility {
  letter?: string;
  name: string;
  address: string;
  licences: Licence[];
}

export type Stage = 'manufactured' | 'imported' | 'packed';

export interface RoleSection {
  stage: Stage;
  title: string;
  facilities: Facility[];
}

export interface TraceabilityRecord {
  roles: RoleSection[];
  // License field ke wo numbers jo kisi bhi address me nahi mile.
  otherLicences: Licence[];
}

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// 10+ digits = licence number. FSSAI 14 digits ka hota hai; chhote/galat numbers
// bhi pakad lete hain taaki wo chupke se gayab na ho jaayein.
const LICENCE_NUMBER = /\d{10,}/g;

// Address text ke andar likha licence: "FSSAI LIC NO. 108...", "(FSSAI: 100...)",
// "; FSSAI No. 124...", "FSSAI- 100..." — sab formats sheet me aate hain.
const FSSAI_IN_TEXT =
  /[\s;,(]*\bFSSAI\b[\s.:-]*(?:LIC(?:EN[SC]E)?\b[\s.:-]*)?(?:NO\b[\s.:-]*)?(\d{10,})\s*\)?/gi;

const COMPANY_SUFFIX = /\b(?:PVT\.?\s*LTD|PRIVATE\s+(?:LIMITED|LTD)|LIMITED|LTD|SLU)\b\.?/i;

function numbersIn(text: string | undefined): string[] {
  return String(text ?? '').match(LICENCE_NUMBER) ?? [];
}

function tidy(text: string): string {
  return text
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;])/g, '$1')
    .replace(/,(?=[^\s\d])/g, ', ')
    .replace(/[\s,;]+$/, '')
    .trim();
}

// "(A) ... (B) ..." ko alag facilities me todta hai. Letters sequence me hi maante
// hain, warna "OI (P) LTD." jaisa company name galat jagah tut jaata.
function splitFacilities(value: string): { letter?: string; text: string }[] {
  const text = value.trim();
  if (!/^\(A\)/i.test(text)) return [{ text }];

  const upper = text.toUpperCase();
  const parts: { letter: string; text: string }[] = [];
  let from = 3;
  for (let i = 0; i < LETTERS.length; i++) {
    const next = i + 1 < LETTERS.length ? upper.indexOf(`(${LETTERS[i + 1]})`, from) : -1;
    parts.push({ letter: LETTERS[i], text: text.slice(from, next < 0 ? undefined : next) });
    if (next < 0) break;
    from = next + 3;
  }
  return parts;
}

// Pehli line me company ka naam, baaki address. Naam wahan khatam hota hai jahan
// sabse pehle comma / nayi line / "Pvt. Ltd." / plot number aaye.
function splitName(value: string): { name: string; address: string } {
  const text = value.trim();
  const suffix = COMPANY_SUFFIX.exec(text);
  const ends = [
    text.search(/[,\n]/),
    suffix ? suffix.index + suffix[0].length : -1,
    text.search(/\s(?=\d|(?:BLOCK|PLOT)\b)/i),
  ].filter((i) => i > 0);
  const end = ends.length ? Math.min(...ends) : text.length;
  return {
    name: tidy(text.slice(0, end)),
    address: tidy(text.slice(end).replace(/^[\s,.;]+/, '')).replace(/\.$/, ''),
  };
}

function parseFacility(part: { letter?: string; text: string }, otherLicence: string): Facility {
  const licences: Licence[] = [];
  let text = part.text.replace(FSSAI_IN_TEXT, (_match, number: string) => {
    if (!licences.some((l) => l.value === number)) licences.push({ value: number, isFssai: true });
    return ' ';
  });

  if (otherLicence) {
    const literal = otherLicence
      .split(/\s+/)
      .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('\\s+');
    text = text.replace(new RegExp(`(?:\\bLIC(?:EN[SC]E)?\\b[\\s.:-]*)?(?:\\bNO\\b[\\s.:-]*)?${literal}`, 'i'), () => {
      licences.push({ value: otherLicence, isFssai: false });
      return ' ';
    });
  }

  return { letter: part.letter, ...splitName(text), licences };
}

export function buildTraceabilityRecord(product: Product): TraceabilityRecord {
  const licenceField = (product.fssaiLicense ?? '').trim();
  const fieldNumbers = numbersIn(licenceField);
  const nonNumericLicence = fieldNumbers.length === 0 ? licenceField : '';

  const sources: [Stage, string, string | undefined][] = [
    ['manufactured', 'Manufactured by', product.mfdBy],
    ['imported', 'Imported by', product.importedBy],
    ['packed', 'Packed by', product.pkdBy],
  ];
  // Legacy fallback for records that still use the combined field
  if (!sources.some(([, , value]) => value?.trim())) {
    sources.push(['manufactured', 'Manufactured and packed by', product.manufacturedBy]);
  }

  const roles: RoleSection[] = [];
  for (const [stage, title, value] of sources) {
    if (!value?.trim()) continue;
    roles.push({
      stage,
      title,
      facilities: splitFacilities(value).map((part) => parseFacility(part, nonNumericLicence)),
    });
  }

  const facilities = roles.flatMap((role) => role.facilities);
  const isShown = (licence: string) =>
    facilities.some(
      (f) => f.licences.some((l) => l.value === licence) || f.name.includes(licence) || f.address.includes(licence),
    );

  // Jo number kisi company ke saath match nahi hua use bhi dikhana zaroori hai,
  // par kisi company ke naam pe nahi lagana.
  const otherLicences: Licence[] = [...new Set([...fieldNumbers, ...numbersIn(product.manufacturedBy)])]
    .filter((number) => !isShown(number))
    .map((value) => ({ value, isFssai: true }));
  if (nonNumericLicence && !isShown(nonNumericLicence)) {
    otherLicences.push({ value: nonNumericLicence, isFssai: false });
  }

  return { roles, otherLicences };
}
