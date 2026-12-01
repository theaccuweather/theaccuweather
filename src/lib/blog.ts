// Blog posts: plain static content, no database, no revalidation. Add a new post by adding
// an object here. Keep `date` as YYYY-MM-DD. `body` is an array of paragraphs/sections,
// rendered in order — each item is either a string (paragraph) or a { heading } object.
export type BlogBlock = string | { heading: string };
export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  body: BlogBlock[];
};

export const POSTS: BlogPost[] = [
  {
    slug: 'what-is-pm2-5',
    title: 'What is PM2.5, and why does it matter more than other pollutants?',
    description: 'PM2.5 is the pollutant most AQI scales weigh most heavily. Here is what it actually is, where it comes from, and why size matters more than you would guess.',
    date: '2026-11-28',
    body: [
      'Most air-quality indexes, including the US, India and European scales shown on this site, are usually driven by one pollutant more than any other: PM2.5. Understanding it is the fastest way to understand your city\u2019s AQI number.',
      { heading: 'What PM2.5 actually is' },
      'PM2.5 means particulate matter smaller than 2.5 micrometres across \u2014 about 3% the width of a human hair. It is not one substance but a mix: soot from vehicles and fires, dust, sulphates and nitrates formed from vehicle and industrial exhaust, and more.',
      { heading: 'Why size is the dangerous part' },
      'Larger dust particles (PM10) are mostly filtered by your nose and throat. PM2.5 is small enough to reach deep into the lungs, and the smallest fraction can pass into the bloodstream. That is why health agencies regulate PM2.5 more strictly than PM10, and why it usually sets the "main pollutant" shown on a city\u2019s AQI card.',
      { heading: 'Where it comes from' },
      'Common sources: vehicle exhaust (especially diesel), coal and wood burning, construction dust, and wildfire smoke. Weather matters too \u2014 cool, still air traps PM2.5 near the ground, which is why many cities see their worst readings on calm winter mornings.',
      { heading: 'Check it for your city' },
      'Every city page on this site shows live PM2.5 in micrograms per cubic metre, alongside the other five pollutants and a 24-hour history graph, so you can see whether right now is typical or unusually bad for where you are.',
    ],
  },
  {
    slug: 'reading-the-aqi-scale',
    title: 'Good, Moderate, Unhealthy: what the AQI colour bands actually mean',
    description: 'A single AQI number sounds precise, but the colour band it falls into is what should drive your decisions. Here is what each band means in practice.',
    date: '2026-11-30',
    body: [
      'An AQI of "88" and "94" are practically the same air; "48" and "52" are not, even though the second gap is smaller \u2014 because 52 crosses into the next colour band. The band matters more than the exact number.',
      { heading: 'Good and Moderate (roughly 0\u2013100 on the US scale)' },
      'Air quality poses little or no risk. Sensitive groups (people with asthma, young children, older adults) may notice very mild effects at the upper end of Moderate, but most people need take no action.',
      { heading: 'Unhealthy for sensitive groups and Unhealthy' },
      'Sensitive groups should reduce prolonged outdoor exertion; everyone else can still go about a normal day but may notice mild irritation during heavy exercise outdoors. Once you reach Unhealthy, health agencies recommend everyone limit prolonged outdoor exertion.',
      { heading: 'Very unhealthy and Hazardous' },
      'These are emergency-level readings, most often seen during wildfire smoke events or severe winter pollution episodes. Guidance at this level: avoid outdoor activity, keep windows closed, run an air purifier indoors if you have one, and wear a well-fitted N95 mask if you must go outside.',
      { heading: 'Why standards differ by country' },
      'The US, India (CPCB) and European scales shown on this site use different breakpoints and some different pollutants, because health agencies set thresholds based on their own population studies. That is why the same raw pollution level can show a different AQI number depending on which standard you pick in the header.',
    ],
  },
  {
    slug: 'aqi-and-exercise',
    title: 'Is it safe to run or cycle outdoors today? A quick AQI guide',
    description: 'Exercise increases how much air \u2014 and how much pollution \u2014 you breathe in. Here is how to decide whether to train outdoors, move indoors, or just wait.',
    date: '2026-12-01',
    body: [
      'During moderate exercise you can breathe in 10 to 20 times more air per minute than at rest, almost all of it through the mouth, bypassing the nose\u2019s natural filtering. That is why the same AQI reading is more significant for a runner or cyclist than for someone walking to a shop.',
      { heading: 'Good or Moderate' },
      'No real restriction. Train as planned.',
      { heading: 'Unhealthy for sensitive groups' },
      'If you have asthma, are pregnant, elderly, or training with children, consider shortening the session or moving it indoors. Otherwise, a normal session is fine but consider easing off very high-intensity intervals.',
      { heading: 'Unhealthy or worse' },
      'Move training indoors, or reschedule for early morning if the forecast on your city page shows cleaner air later in the day. PM2.5 in particular tends to be worse during calm evenings and better after rain or wind picks up \u2014 check the 24-hour graph on your city page before deciding.',
      { heading: 'A simple rule of thumb' },
      'If the AQI card\u2019s colour is green or yellow, train as normal. Orange, shorten or ease off. Red or worse, move indoors. The scale bar on every city page shows exactly where today\u2019s reading sits.',
    ],
  },
];

export const getPost = (slug: string): BlogPost | undefined => POSTS.find((p) => p.slug === slug);
export const listPosts = (): BlogPost[] => [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
