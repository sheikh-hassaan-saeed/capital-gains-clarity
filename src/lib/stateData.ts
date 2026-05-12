export interface StateInfo {
  name: string;
  slug: string;
  abbreviation: string;
  taxType: 'progressive' | 'flat' | 'none';
  maxRate: string;
  description: string;
}

export const STATES_DATA: Record<string, StateInfo> = {
  'new-jersey': {
    name: 'New Jersey',
    slug: 'new-jersey',
    abbreviation: 'NJ',
    taxType: 'progressive',
    maxRate: '10.75%',
    description: 'New Jersey taxes capital gains as ordinary income. Rates range from 1.4% to 10.75% for 2026.',
  },
  'new-york': {
    name: 'New York',
    slug: 'new-york',
    abbreviation: 'NY',
    taxType: 'progressive',
    maxRate: '10.9%',
    description: 'New York taxes capital gains at progressive rates. NYC residents may face additional local taxes.',
  },
  'california': {
    name: 'California',
    slug: 'california',
    abbreviation: 'CA',
    taxType: 'progressive',
    maxRate: '13.3%',
    description: 'California has the highest state capital gains tax in the US, reaching up to 13.3% for top earners. There is no special rate for long-term gains.',
  },
  'florida': {
    name: 'Florida',
    slug: 'florida',
    abbreviation: 'FL',
    taxType: 'none',
    maxRate: '0%',
    description: 'Florida has no state income tax, making it one of the most tax-efficient states for selling stocks, crypto, or real estate.',
  },
  'texas': {
    name: 'Texas',
    slug: 'texas',
    abbreviation: 'TX',
    taxType: 'none',
    maxRate: '0%',
    description: 'Texas does not have a state income tax, making it a popular destination for asset liquidations.',
  },
  'pennsylvania': {
    name: 'Pennsylvania',
    slug: 'pennsylvania',
    abbreviation: 'PA',
    taxType: 'flat',
    maxRate: '3.07%',
    description: 'Pennsylvania applies a flat 3.07% tax rate to all capital gains, regardless of income level.',
  },
  'illinois': {
    name: 'Illinois',
    slug: 'illinois',
    abbreviation: 'IL',
    taxType: 'flat',
    maxRate: '4.95%',
    description: 'Illinois taxes capital gains at a flat rate of 4.95%. It does not offer a preferential rate for long-term investments.',
  },
  'washington': {
    name: 'Washington',
    slug: 'washington',
    abbreviation: 'WA',
    taxType: 'none',
    maxRate: '7% (Gains over $250k)',
    description: 'Washington has no state income tax, but applies a 7% tax on long-term capital gains exceeding $250,000.',
  },
  'georgia': {
    name: 'Georgia',
    slug: 'georgia',
    abbreviation: 'GA',
    taxType: 'progressive',
    maxRate: '5.49%',
    description: 'Georgia taxes capital gains as ordinary income, with a top rate of 5.49% for 2026.',
  },
  'north-carolina': {
    name: 'North Carolina',
    slug: 'north-carolina',
    abbreviation: 'NC',
    taxType: 'flat',
    maxRate: '4.5%',
    description: 'North Carolina has a flat income tax rate of 4.5% which applies to all capital gains.',
  },
  'arizona': {
    name: 'Arizona',
    slug: 'arizona',
    abbreviation: 'AZ',
    taxType: 'flat',
    maxRate: '2.5%',
    description: 'Arizona recently moved to a flat tax of 2.5%, making it one of the more competitive states for investors.',
  },
  'massachusetts': {
    name: 'Massachusetts',
    slug: 'massachusetts',
    abbreviation: 'MA',
    taxType: 'flat',
    maxRate: '5.0% - 12.0%',
    description: 'Massachusetts taxes most capital gains at 5%, but short-term gains can be taxed as high as 12%.',
  },
  'tennessee': {
    name: 'Tennessee',
    slug: 'tennessee',
    abbreviation: 'TN',
    taxType: 'none',
    maxRate: '0%',
    description: 'Tennessee has no state income tax, ensuring you keep 100% of your gains after federal taxes.',
  },
  'indiana': {
    name: 'Indiana',
    slug: 'indiana',
    abbreviation: 'IN',
    taxType: 'flat',
    maxRate: '3.05%',
    description: 'Indiana applies a flat 3.05% rate to capital gains, plus potential local county taxes.',
  },
  'virginia': {
    name: 'Virginia',
    slug: 'virginia',
    abbreviation: 'VA',
    taxType: 'progressive',
    maxRate: '5.75%',
    description: 'Virginia taxes capital gains at the same rates as ordinary income, up to 5.75%.',
  },
  'minnesota': {
    name: 'Minnesota',
    slug: 'minnesota',
    abbreviation: 'MN',
    taxType: 'progressive',
    maxRate: '9.85%',
    description: 'Minnesota has high progressive rates and a special 1% surtax on net investment income over $1M.',
  },
};
