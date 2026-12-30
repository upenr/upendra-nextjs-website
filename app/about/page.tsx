import Image from 'next/image';
import { site } from 'content/site';
import { speaking } from 'content/speaking';
import { ExpandableList } from '../components/expandable-list';
import { Fade, PageTitle, Text } from '../components/ui';
import { VisitorLog } from '../guestbook/visitor-log';
import { pageMetadata } from '../lib/metadata';

export const metadata = pageMetadata({
  title: 'About',
  description:
    'About Upendra Rajan: a computer engineer and technology leader at IBM, working across enterprise infrastructure, software and value investing.',
  path: '/about',
});

const sectionTitle = 'text-2xl font-semibold tracking-tight';
const mapUrl =
  'https://www.google.com/maps/d/embed?mid=1DNDs3fIaVs77g3IGDeFxp_D9iRy03d7X&libraries=marker';

export default function AboutPage() {
  const { photo, lead, intro, work, impact } = site.about;
  const { linkedin, github } = site.links;

  return (
    <>
      <Fade>
        <PageTitle>{site.about.title}</PageTitle>
      </Fade>

      <div className="mt-16 grid gap-12 md:grid-cols-[1fr_16rem] md:gap-16">
        <Fade delay={150} className="max-w-3xl space-y-6 md:order-1">
          <p className="text-2xl font-medium leading-snug">{lead}</p>
          {intro.map((p) => (
            <Text key={p}>{p}</Text>
          ))}
        </Fade>

        <Fade delay={300} className="order-first md:order-2">
          <Image
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            priority
            sizes="(min-width: 768px) 256px, 160px"
            className="h-auto w-40 rounded-lg md:w-full"
          />
        </Fade>
      </div>

      <Fade delay={450}>
        <section aria-labelledby="my-work" className="mt-24">
          <h2 id="my-work" className={sectionTitle}>
            {work.title}
          </h2>
          <div className="max-w-3xl">
            <h3 className="mt-6 font-semibold">{work.role}</h3>
            <div className="mt-4 space-y-6">
              {work.paragraphs.map((p) => (
                <Text key={p}>{p}</Text>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="leadership" className="mt-20">
          <h2 id="leadership" className={sectionTitle}>
            {impact.title}
          </h2>
          <div className="max-w-3xl">
            <ul className="mt-6 space-y-5">
              {impact.items.map((item) => (
                <li key={item.title}>
                  <strong className="font-semibold">{item.title}:</strong>{' '}
                  {item.text}
                </li>
              ))}
            </ul>
            <p className="mt-8">{impact.closing}</p>
          </div>
        </section>

        <section aria-labelledby="speaking" className="mt-20">
          <h2 id="speaking" className={sectionTitle}>
            {speaking.title}
          </h2>
          <p className="mb-6 mt-4 max-w-3xl">{speaking.intro}</p>
          <ExpandableList
            items={speaking.events}
            visible={speaking.visibleByDefault}
            label="View all speaking engagements"
          />
        </section>

        <section aria-labelledby="cities" className="mt-20">
          <h2 id="cities" className={sectionTitle}>
            Cities visited
          </h2>
          {/* Phones: Google's own fit-to-all-markers view. */}
          <iframe
            className="mt-6 h-[320px] w-full rounded-lg md:hidden"
            src={mapUrl}
            title="Map of cities Upendra has travelled to"
            loading="lazy"
            style={{ border: 0 }}
          />
          {/* Larger screens: zoomed in a step, centred so every marker is visible. */}
          <iframe
            className="mt-6 hidden h-[500px] w-full rounded-lg md:block"
            src={`${mapUrl}&ll=15,20&z=2`}
            title="Map of cities Upendra has travelled to"
            loading="lazy"
            style={{ border: 0 }}
          />
        </section>

        <p className="mt-20 flex flex-wrap gap-x-8 gap-y-2">
          <a
            className="link"
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="link"
            href={github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </p>

        <section
          aria-labelledby="visitor-log"
          className="mt-20 border-t border-line pt-10"
        >
          <h2 id="visitor-log" className={sectionTitle}>
            Visitor Log
          </h2>
          <p className="mb-6 mt-4">Sign in and enter a comment!</p>
          <VisitorLog />
        </section>
      </Fade>
    </>
  );
}
