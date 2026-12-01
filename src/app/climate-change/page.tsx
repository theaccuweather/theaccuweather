import type { Metadata } from 'next';
import Link from 'next/link';
import Section from '@/components/Section';

export const metadata: Metadata = {
  title: 'Climate change and air quality',
  description: 'How a warming climate makes air pollution worse, in plain language, with links to live AQI and weather data.',
  alternates: { canonical: '/climate-change' },
};

export default function ClimateChangePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Climate change and air quality</h1>
      <Section title="Two problems, one cause">
        <p className="text-sm leading-relaxed">
          Climate change and air pollution come from largely the same source: burning fossil fuels for power,
          transport and industry. CO&#8322; and other greenhouse gases build up and warm the planet over decades;
          the same combustion also releases the particles and gases (PM2.5, PM10, NO&#8322;, ozone) that this
          site measures right now, in real time, for your city.
        </p>
      </Section>
      <Section title="How a warmer climate makes air worse">
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
          <li><b>Heat builds ozone.</b> Ground-level ozone forms faster in sunlight and heat, so hotter days tend to mean higher ozone readings.</li>
          <li><b>Longer, more intense wildfire seasons.</b> Drier, hotter conditions increase wildfire frequency; smoke can push PM2.5 to hazardous levels hundreds of kilometres from the fire.</li>
          <li><b>Stagnant air traps pollution.</b> Weather patterns linked to a changing climate can reduce wind and rain that normally clear pollutants, letting them accumulate near the ground.</li>
          <li><b>Longer pollen seasons.</b> Warmer, longer growing seasons extend pollen exposure, compounding respiratory effects alongside particulate pollution.</li>
        </ul>
      </Section>
      <Section title="What you can check right now">
        <p className="text-sm leading-relaxed">
          You don&rsquo;t need to wait for a report to see this in your own city. On any{' '}
          <Link href="/" className="text-link hover:underline">city page</Link>, the AQI tab shows live PM2.5,
          PM10 and ozone, plus a 24-hour graph and a 30-day history so you can see whether a hot spell or a
          distant wildfire is raising your air pollution. The{' '}
          <Link href="/ranking" className="text-link hover:underline">ranking page</Link> shows which big
          cities have the worst air right now, and the{' '}
          <Link href="/map" className="text-link hover:underline">world map</Link> shows the pattern across
          whole regions at a glance.
        </p>
      </Section>
      <Section title="Where this comes from">
        <p className="text-sm leading-relaxed">
          This page is general background, not original research. For deeper reading, the Intergovernmental
          Panel on Climate Change (IPCC) and the World Health Organization both publish free reports on the
          link between climate change and air quality.
        </p>
      </Section>
    </div>
  );
}
