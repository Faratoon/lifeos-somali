/**
 * Xaqiiqooyinka cilmi-baadhiseed ee biyaha (hydration facts).
 * Maalin kasta xaqiiqo cusub ayaa la muujiyaa — isha waa mid la xaqiijin karo.
 *
 * Sources: WHO, NIH (NIDDK / News in Health), Harvard Health,
 * National Academies (IOM), USGS, ACSM.
 */

import type { Lang } from '@/lib/types';

export interface HydrationFact {
  id: string;
  text: Record<Lang, string>;
  sourceName: string;
  sourceUrl: string;
}

export const HYDRATION_FACTS: HydrationFact[] = [
  {
    id: 'kidney-stones',
    text: {
      so: 'Cabista biyo ku filan waxay yarayn kartaa halista dhagaxyada kelyaha — kelyuhu waxay u baahan yihiin biyo badan si ay u nadiifiyaan.',
      en: 'Drinking enough water can lower the risk of kidney stones — your kidneys need fluid to flush waste out.',
    },
    sourceName: 'NIH · NIDDK',
    sourceUrl: 'https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones',
  },
  {
    id: 'not-eight-glasses',
    text: {
      so: '8 koob ma aha sharci qasab ah. Baahidaada biyaha waxay ku xiran tahay miisaankaaga, cimilada iyo inta aad dhaqaaqdo.',
      en: "Eight glasses is not a hard rule. Your fluid needs depend on your body weight, climate and activity level.",
    },
    sourceName: 'Harvard Health',
    sourceUrl: 'https://www.health.harvard.edu/staying-healthy/how-much-water-should-you-drink',
  },
  {
    id: 'daily-intake',
    text: {
      so: 'Talo ahaan rag ~3.7 litir iyo dumar ~2.7 litir maalintii — waxaa ku jira biyaha cuntada iyo cabitaannada kale.',
      en: 'As a guide, men need about 3.7 L and women about 2.7 L of total fluids per day — including water from food and other drinks.',
    },
    sourceName: 'National Academies (IOM)',
    sourceUrl: 'https://nap.nationalacademies.org/read/10925/chapter/1',
  },
  {
    id: 'safe-water-right',
    text: {
      so: 'WHO: biyo nadiif ah oo la heli karo waa xuquuq aasaasi ah oo bini\'aadamka — ma aha mudnaan.',
      en: 'WHO: access to safe water is a basic human right — not a privilege.',
    },
    sourceName: 'WHO',
    sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/drinking-water',
  },
  {
    id: 'kids-elders',
    text: {
      so: 'Carruurta iyo waayeelka ayaa ugu nugul fuuqbaxa, sababtoo ah calaamadaha harraadka ayaa uga yaraada ama aan si fiican loo aqoonsan.',
      en: 'Children and older adults are most at risk of dehydration, because thirst signals are weaker or harder to notice.',
    },
    sourceName: 'WHO',
    sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease',
  },
  {
    id: 'coffee-tea',
    text: {
      so: 'Kafee iyo shaah waxay kaa caawiyaan biyo cabista maalinta — kafeenka xad-dhaafka ah kaliya ayaa dhibaato keeni kara.',
      en: 'Coffee and tea do count towards daily fluids — only very high caffeine intake becomes an issue.',
    },
    sourceName: 'Harvard Health',
    sourceUrl: 'https://www.health.harvard.edu/staying-healthy/how-much-water-should-you-drink',
  },
  {
    id: 'body-water',
    text: {
      so: 'Jirka bini\'aadamka wuxuu ka kooban yahay ~60% biyo; maskaxda iyo qalbiga ayaa ka badan.',
      en: 'The human body is about 60% water — the brain and heart contain even more.',
    },
    sourceName: 'USGS Water Science School',
    sourceUrl:
      'https://www.usgs.gov/special-topics/water-science-school/science/water-you-water-and-human-body',
  },
  {
    id: 'food-water',
    text: {
      so: 'Qiyaastii 20% biyaha jirkaaga waxay ka timaadaa cuntada — khudaarta iyo miraha ayaa ka buuxa biyo.',
      en: 'About 20% of your daily water comes from food — fruit and vegetables are full of it.',
    },
    sourceName: 'National Academies (IOM)',
    sourceUrl: 'https://nap.nationalacademies.org/read/10925/chapter/1',
  },
  {
    id: 'mood-focus',
    text: {
      so: 'Fuuqbax fudud (1–2%) waxay saameyn kartaa feejignaanta, xusuusta iyo niyadda — biyo cab ka hor inta aadan daalin.',
      en: 'Mild dehydration (1–2%) can affect focus, memory and mood — drink before you feel drained.',
    },
    sourceName: 'NIH · News in Health',
    sourceUrl: 'https://newsinhealth.nih.gov/2023/06/hydrating-your-health',
  },
  {
    id: 'kidney-filter',
    text: {
      so: 'Kelyuhu waxay maalintii sifeeyaan ~150 litir oo dhiig — biyo ku filan ayaa ka caawiya hawshan.',
      en: 'Your kidneys filter roughly 150 litres of blood a day — enough water helps them do it.',
    },
    sourceName: 'NIH · NIDDK',
    sourceUrl: 'https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work',
  },
  {
    id: 'sport-performance',
    text: {
      so: 'Haddii jimicsi ka lumiyo 2% miisaankaaga (dhidid), awooddaada iyo feejignaantaada way yaraan kartaa.',
      en: 'Losing about 2% of your body weight in sweat during exercise can reduce performance and focus.',
    },
    sourceName: 'American College of Sports Medicine',
    sourceUrl:
      'https://www.acsm.org/education-resources/trending-topics-resources/exercise-and-fluid-replacement',
  },
  {
    id: 'heat-east-africa',
    text: {
      so: 'Cimilada kulul (sida Bariga Afrika) waxay kordhisaa lumista biyaha — cab ka hor intaadan harraadin, ma aha kadib.',
      en: 'Hot climates such as East Africa increase fluid loss — drink before thirst, not after.',
    },
    sourceName: 'WHO · Heat & Health',
    sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health',
  },
  {
    id: 'urine-colour',
    text: {
      so: 'Midabka kaadida waa tilmaame fudud: huruud khafiif ah = biyo ku filan; huruud mugdi ah = cab biyo dheeraad ah.',
      en: 'Urine colour is a simple hydration signal: pale straw = well hydrated; dark amber = drink more.',
    },
    sourceName: 'Cleveland Clinic',
    sourceUrl: 'https://my.clevelandclinic.org/health/diseases/17772-dehydration',
  },
  {
    id: 'temperature',
    text: {
      so: 'Biyaha jirka waxay nidaamiyaan heerkulka, qaadaan nafaqada oo ilaaliya kala-goysyada — waa "marin" nololeed.',
      en: 'Water regulates body temperature, carries nutrients and protects joints — it is a life transport system.',
    },
    sourceName: 'NIH · News in Health',
    sourceUrl: 'https://newsinhealth.nih.gov/2023/06/hydrating-your-health',
  },
  {
    id: 'thirst-age',
    text: {
      so: 'Marka aad da\'da kordho, dareenka harraadka ayaa yaraada — sidaas darteed waayeelka waa in ay si badheedh ah u cabaan.',
      en: 'Thirst sensitivity decreases with age, so older adults should drink on a schedule, not just on thirst.',
    },
    sourceName: 'Harvard Health',
    sourceUrl: 'https://www.health.harvard.edu/staying-healthy/how-much-water-should-you-drink',
  },
  {
    id: 'breastfeeding',
    text: {
      so: 'Hooyada nuujinaysa waxay u baahan tahay biyo dheeraad ah — nuujinta waxay kordhisaa baahida biyaha.',
      en: 'Breastfeeding mothers need extra fluids — lactation increases daily water needs.',
    },
    sourceName: 'WHO',
    sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/breastfeeding',
  },
];

/** Hash fudud oo maalin kasta xaqiiqo kala duwan bixiya (stable per day). */
function hashDayKey(dayKey: string): number {
  let hash = 0;
  for (let i = 0; i < dayKey.length; i += 1) {
    hash = (hash * 31 + dayKey.charCodeAt(i)) % 100_000;
  }
  return hash;
}

export function getFactForDay(dayKey: string, shift = 0): HydrationFact {
  const index = (hashDayKey(dayKey) + shift) % HYDRATION_FACTS.length;
  return HYDRATION_FACTS[(index + HYDRATION_FACTS.length) % HYDRATION_FACTS.length];
}
