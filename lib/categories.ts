export interface CategoryItem {
  name: string;
  labelBn: string;
  icon: string;
  badgeBg: string;
  badgeText: string;
}

export const PRESET_CATEGORIES: CategoryItem[] = [
  { name: 'Land & Registration', labelBn: 'জমি ও রেজিস্ট্রেশন', icon: '🏞️', badgeBg: 'bg-emerald-50', badgeText: 'text-emerald-800' },
  { name: 'Design & Approval', labelBn: 'নকশা ও অনুমোদন', icon: '📋', badgeBg: 'bg-blue-50', badgeText: 'text-blue-800' },
  { name: 'Foundation', labelBn: 'ভিত্তি ও ফাউন্ডেশন', icon: '🏗️', badgeBg: 'bg-amber-50', badgeText: 'text-amber-800' },
  { name: 'Bricks & Masonry', labelBn: 'ইট ও গাঁথুনি', icon: '🧱', badgeBg: 'bg-orange-50', badgeText: 'text-orange-800' },
  { name: 'Cement & Sand', labelBn: 'সিমেন্ট ও বালু', icon: '⏳', badgeBg: 'bg-yellow-50', badgeText: 'text-yellow-800' },
  { name: 'Rod & Steel', labelBn: 'রড ও স্টিল', icon: '🔩', badgeBg: 'bg-slate-100', badgeText: 'text-slate-800' },
  { name: 'Labor Wages', labelBn: 'মিস্ত্রি ও শ্রমিক মজুরি', icon: '👷‍♂️', badgeBg: 'bg-cyan-50', badgeText: 'text-cyan-800' },
  { name: 'Electrical', labelBn: 'ইলেকট্রিক্যাল ও বৈদ্যুতিক', icon: '⚡', badgeBg: 'bg-amber-50', badgeText: 'text-amber-800' },
  { name: 'Plumbing & Sanitary', labelBn: 'প্লাম্বিং ও স্যানিটারি', icon: '🚿', badgeBg: 'bg-sky-50', badgeText: 'text-sky-800' },
  { name: 'Tiles & Flooring', labelBn: 'টাইলস ও ফ্লোরিং', icon: '🪵', badgeBg: 'bg-stone-100', badgeText: 'text-stone-800' },
  { name: 'Doors & Windows', labelBn: 'দরজা ও জানালা', icon: '🚪', badgeBg: 'bg-rose-50', badgeText: 'text-rose-800' },
  { name: 'Paint & Finish', labelBn: 'রং ও ফিনিশিং', icon: '🎨', badgeBg: 'bg-purple-50', badgeText: 'text-purple-800' },
  { name: 'Furniture & Fixtures', labelBn: 'আসবাবপত্র ও ফিক্সচার', icon: '🛋️', badgeBg: 'bg-indigo-50', badgeText: 'text-indigo-800' },
  { name: 'Transport', labelBn: 'পরিবহন ও ভাড়া', icon: '🚚', badgeBg: 'bg-teal-50', badgeText: 'text-teal-800' },
  { name: 'Miscellaneous', labelBn: 'অন্যান্য খরচ', icon: '📦', badgeBg: 'bg-gray-100', badgeText: 'text-gray-800' },
];

export function getCategoryMeta(name: string): CategoryItem {
  const match = PRESET_CATEGORIES.find(
    (c) => c.name.toLowerCase() === (name || '').trim().toLowerCase()
  );
  return (
    match || {
      name: name || 'Miscellaneous',
      labelBn: name || 'অন্যান্য খরচ',
      icon: '📦',
      badgeBg: 'bg-gray-100',
      badgeText: 'text-gray-800',
    }
  );
}

const CATEGORY_KEYWORDS: Array<{ category: string; keywords: string[] }> = [
  {
    category: 'Rod & Steel',
    keywords: ['rod', 'steel', 'rebar', 'tmt', 'khamba', 'pillar', 'column', 'girder', 'angle', 'রড', 'স্টিল', 'খাম্বা', 'পিলার', 'কলাম'],
  },
  {
    category: 'Cement & Sand',
    keywords: ['cement', 'sand', 'balu', 'bali', 'stone', 'khoa', 'pathor', 'concrete', 'dhalai', 'সিমেন্ট', 'বালু', 'বালি', 'পাথর', 'খোয়া', 'ঢালাই'],
  },
  {
    category: 'Bricks & Masonry',
    keywords: ['brick', 'bricks', 'eet', 'masonry', 'block', 'gathuni', 'ইট', 'গাঁথুনি', 'ব্লক'],
  },
  {
    category: 'Electrical',
    keywords: ['electric', 'electrical', 'wire', 'cable', 'switch', 'socket', 'breaker', 'mcb', 'motor', 'pump', 'fan', 'light', 'bulb', 'earthing', 'meter', 'তার', 'সুইচ', 'সকেট', 'মোটর', 'লাইট', 'ফ্যান', 'ইলেকট্রিক', 'বৈদ্যুতিক'],
  },
  {
    category: 'Plumbing & Sanitary',
    keywords: ['plumb', 'plumbing', 'sanitary', 'pipe', 'pvc', 'upvc', 'cpvc', 'tank', 'commode', 'toilet', 'basin', 'sink', 'tap', 'faucet', 'shower', 'bathroom', 'পাইপ', 'ট্যাংক', 'ট্যাপ', 'বেসিন', 'টয়লেট', 'কমোড', 'প্লাম্বিং', 'স্যানিটারি'],
  },
  {
    category: 'Doors & Windows',
    keywords: ['door', 'doors', 'window', 'windows', 'dorja', 'janala', 'thai', 'glass', 'grill', 'gate', 'lock', 'hinge', 'choukath', 'দরজা', 'জানালা', 'গ্রিল', 'গেট', 'গ্লাস', 'থাই', 'চৌকাঠ', 'তালা'],
  },
  {
    category: 'Tiles & Flooring',
    keywords: ['tiles', 'tile', 'marble', 'granite', 'mosaic', 'floor', 'flooring', 'grout', 'টাইলস', 'মার্বেল', 'ফ্লোর', 'মোজাইক'],
  },
  {
    category: 'Paint & Finish',
    keywords: ['paint', 'painting', 'putty', 'primer', 'distemper', 'varnish', 'polish', 'rong', 'রং', 'পুটিং', 'প্রাইমার', 'পেইন্ট', 'বার্নিশ'],
  },
  {
    category: 'Labor Wages',
    keywords: ['labor', 'labour', 'wage', 'wages', 'mistri', 'worker', 'rajmistri', 'helper', 'jogali', 'contractor', 'salary', 'beton', 'majuri', 'মিস্ত্রি', 'রাজমিস্ত্রি', 'শ্রমিক', 'জোগালি', 'মজুরি', 'বেতন', 'কন্ট্রাক্টর'],
  },
  {
    category: 'Foundation',
    keywords: ['foundation', 'piling', 'pile', 'excavation', 'earthwork', 'mati', 'footing', 'vitti', 'ফাউন্ডেশন', 'পাইলিং', 'ভিত্তি', 'মাটি'],
  },
  {
    category: 'Land & Registration',
    keywords: ['land', 'plot', 'jomi', 'registry', 'registration', 'dalil', 'dolil', 'mutation', 'namjari', 'khajna', 'জমি', 'রেজিস্ট্রেশন', 'দলিল', 'নামজারি', 'খাজনা'],
  },
  {
    category: 'Design & Approval',
    keywords: ['design', 'plan', 'drawing', 'architect', 'engineer', 'rajuk', 'approval', 'soil test', 'naksha', 'noksha', 'নকশা', 'ড্রইং', 'প্ল্যান', 'অনুমোদন'],
  },
  {
    category: 'Furniture & Fixtures',
    keywords: ['furniture', 'cabinet', 'wardrobe', 'kitchen', 'almari', 'bed', 'sofa', 'table', 'chair', 'curtain', 'fixture', 'wood', 'kath', 'plywood', 'আসবাব', 'ফার্নিচার', 'কেবিনেট', 'আলমারি', 'কাঠ'],
  },
  {
    category: 'Transport',
    keywords: ['transport', 'truck', 'van', 'pickup', 'rickshaw', 'bhara', 'vara', 'delivery', 'carrying', 'freight', 'ভাড়া', 'ট্রাক', 'ভ্যান', 'পিকআপ', 'পরিবহন', 'গাড়ি'],
  },
];

export function suggestCategoryFromName(name: string): string | null {
  const normalized = (name || '').trim().toLowerCase();
  if (!normalized) return null;

  for (const entry of CATEGORY_KEYWORDS) {
    for (const kw of entry.keywords) {
      // For short ASCII keywords (<= 3 chars), require word boundary so e.g. "bar" or "it" doesn't over-match
      if (/^[a-z0-9]+$/i.test(kw) && kw.length <= 3) {
        const regex = new RegExp(`\\b${kw}\\b`, 'i');
        if (regex.test(normalized)) return entry.category;
      } else if (normalized.includes(kw.toLowerCase())) {
        return entry.category;
      }
    }
  }
  return null;
}

/**
 * Formats an amount in Bangladeshi Taka like "৳ 0.00" or "৳ 1,250,000.00"
 */
export function formatTaka(amount: number): string {
  let numericAmount = typeof amount === 'number' && !isNaN(amount) ? amount : 0;
  if (Object.is(numericAmount, -0) || numericAmount === 0) {
    numericAmount = 0;
  }
  return `৳ ${numericAmount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Formats a date string (YYYY-MM-DD) into UK style "15 Oct 2024" without timezone shift
 */
export function formatDateDisplay(dateStr: string): string {
  if (!dateStr) return '';
  const dateOnly = dateStr.split('T')[0];
  const parts = dateOnly.split('-');
  if (parts.length === 3) {
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    const d = new Date(year, month, day);
    if (!isNaN(d.getTime())) {
      return d.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    }
  }
  return dateStr;
}
