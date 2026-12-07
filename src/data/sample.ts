/**
 * A small, static set of parliamentary records with primary-source links.
 * The score counts completed outcomes only; this is not an exhaustive audit.
 */

import type { PartyProfile } from '@/types'

export const partyProfiles: PartyProfile[] = [
  {
    id: 'labor',
    name: 'Australian Labor Party',
    shortName: 'Labor',
    role: 'Federal government',
    accent: '#c83b3b',
    outcomes: [
      {
        id: 'help-debt-cut',
        title: '20% student debt reduction',
        date: '2025',
        topic: 'education',
        status: 'completed',
        summary:
          'The Universities Accord (Cutting Student Debt by 20 Per Cent) Act 2025 received assent as Act No. 30.',
        sourceLabel: 'Parliament bill record',
        sourceUrl:
          'https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/Bills_Search_Results/Result?bId=r7342',
      },
      {
        id: 'first-home-buyer-deal',
        title: 'First-home buyer housing deal',
        date: '2026',
        topic: 'housing',
        status: 'underway',
        summary:
          'The government announced an agreement intended to unlock 17,000 homes in South Australia; construction is planned for 2026–27.',
        sourceLabel: 'Prime Minister’s announcement',
        sourceUrl:
          'https://www.pm.gov.au/media/first-deal-struck-deliver-100000-new-homes-first-home-buyers',
      },
    ],
  },
  {
    id: 'liberal',
    name: 'Liberal Party of Australia',
    shortName: 'Liberal',
    role: 'Opposition · Coalition',
    accent: '#245a9b',
    outcomes: [
      {
        id: 'no-jab-no-pay',
        title: 'No Jab No Pay Repeal Bill',
        date: '2025–26',
        topic: 'health',
        status: 'not-proceeding',
        summary:
          'Senator Alex Antic introduced the private bill. Parliament records its status as “Not Proceeding”; it is a proposal, not a delivered outcome.',
        sourceLabel: 'Parliament bill record',
        sourceUrl:
          'https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/Bills_Search_Results/Result?bId=s1482',
      },
      {
        id: 'defence-heritage',
        title: 'Protecting Australia’s Defence Heritage Bill',
        date: '2026',
        topic: 'defence',
        status: 'proposed',
        summary:
          'Senator James Paterson sponsored this private bill. The Parliament record shows it before the Senate, not enacted.',
        sourceLabel: 'Parliament bill record',
        sourceUrl:
          'https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/Bills_Search_Results/Result?bId=s1522',
      },
    ],
  },
  {
    id: 'nationals',
    name: 'National Party of Australia',
    shortName: 'Nationals',
    role: 'Opposition · Coalition',
    accent: '#2c704c',
    outcomes: [
      {
        id: 'repeal-net-zero',
        title: 'Repeal Net Zero Bill',
        date: '2025',
        topic: 'climate',
        status: 'proposed',
        summary:
          'Senator Matthew Canavan sponsored the private bill. Parliament lists it before the Senate; introduction alone is not a completed outcome.',
        sourceLabel: 'Parliament bill record',
        sourceUrl:
          'https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/Bills_Search_Results/Result?bId=s1469',
      },
      {
        id: 'prime-agricultural-land',
        title: 'Prime Agricultural Land Protection Bill',
        date: '2026',
        topic: 'agriculture',
        status: 'proposed',
        summary:
          'Senator Matthew Canavan sponsored a bill to establish a framework for identifying and protecting prime agricultural land. It remains before the Senate.',
        sourceLabel: 'Parliament bill record',
        sourceUrl:
          'https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/Bills_Search_Results/Result?bId=s1490',
      },
    ],
  },
  {
    id: 'greens',
    name: 'Australian Greens',
    shortName: 'Greens',
    role: 'Minor party · Senate',
    accent: '#167653',
    outcomes: [
      {
        id: 'environment-protection-reform',
        title: 'Environment Protection Reform Bill',
        date: '2025',
        topic: 'environment',
        status: 'completed',
        summary:
          'The Parliament record lists 91 Australian Greens amendments agreed to before the bill passed both Houses on 28 November 2025.',
        sourceLabel: 'Parliament bill record',
        sourceUrl:
          'https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/Bills_Search_Results/Result?bId=r7398',
      },
      {
        id: 'tertiary-education-commission',
        title: 'Australian Tertiary Education Commission',
        date: '2026',
        topic: 'education',
        status: 'completed',
        summary:
          'The Parliament record lists 15 Australian Greens amendments agreed to before the bill passed both Houses on 31 March 2026.',
        sourceLabel: 'Parliament bill record',
        sourceUrl:
          'https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/Bills_Search_Results/Result?bId=r7416',
      },
    ],
  },
  {
    id: 'one-nation',
    name: 'Pauline Hanson’s One Nation',
    shortName: 'One Nation',
    role: 'Senate crossbench',
    accent: '#5d4b39',
    outcomes: [
      {
        id: 'foreign-terrorist-fighters',
        title: 'Protecting Australians from Foreign Terrorist Fighters Bill',
        date: '2026',
        topic: 'security',
        status: 'proposed',
        summary:
          'Senator Pauline Hanson introduced the private bill. The parliamentary speech records the proposal; it is not evidence of an enacted outcome.',
        sourceLabel: 'Parliament speech',
        sourceUrl:
          'https://parlinfo.aph.gov.au/parlInfo/search/display/display.w3p;query=Id%3A%22chamber%2Fhansards%2F29239%2F0009%22',
      },
      {
        id: 'safe-staffing-guarantee',
        title: 'Safe Staffing Guarantee Bill',
        date: '2026',
        topic: 'governance',
        status: 'proposed',
        summary:
          'Senator Pauline Hanson sponsored a bill on staffing for non-government parliamentarians. The record shows it before the Senate.',
        sourceLabel: 'Parliament bill record',
        sourceUrl:
          'https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/Bills_Search_Results/Result?bId=s1523',
      },
    ],
  },
]
