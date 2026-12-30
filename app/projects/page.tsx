import Image from 'next/image';
import Link from 'next/link';
import { projects } from 'content/projects';
import { Fade, PageTitle, Text } from '../components/ui';
import { pageMetadata } from '../lib/metadata';

export const metadata = pageMetadata({
  title: 'Projects',
  description:
    'Things Upendra Rajan has built: CourseManage.org, IBM Cloud Access Automation, enterprise technology education, and other personal projects.',
  path: '/projects',
});

const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function ProjectsPage() {
  return (
    <>
      <Fade>
        <PageTitle>Things I&rsquo;ve built</PageTitle>
      </Fade>

      <div className="mt-16 space-y-20">
        {projects.map((project, i) => {
          const subline = [project.tagline, project.year]
            .filter(Boolean)
            .join(' · ');

          return (
            <Fade as="article" delay={150 + i * 100} key={project.name}>
              <div className="border-t border-line pt-10">
                <div
                  className={
                    project.image
                      ? 'grid gap-8 sm:grid-cols-[1fr_11rem] sm:gap-12'
                      : ''
                  }
                >
                  <div className="max-w-3xl">
                    <h2 className="text-2xl font-semibold tracking-tight">
                      {project.name}
                      {project.status && (
                        <span className="ml-2 text-base font-normal text-muted">
                          ({project.status})
                        </span>
                      )}
                    </h2>
                    {subline && (
                      <p className="mt-1 text-muted">{subline}</p>
                    )}

                    <Text className="mt-6">{project.description}</Text>

                    {project.builtWith && (
                      <p className="mt-4">
                        <span className="text-muted">Built with: </span>
                        {project.builtWith}
                      </p>
                    )}
                    {project.impact && (
                      <p className="mt-4">
                        <span className="text-muted">Impact: </span>
                        {project.impact}
                      </p>
                    )}

                    {project.links && (
                      <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
                        {project.links.map((link) => (
                          <li key={link.href}>
                            {link.href.startsWith('/') ? (
                              <Link
                                href={link.href}
                                className="link"
                                {...newTab}
                              >
                                {link.label}
                              </Link>
                            ) : (
                              <a href={link.href} className="link" {...newTab}>
                                {link.label}
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {project.image && (
                    <Image
                      src={project.image.src}
                      width={project.image.width}
                      height={project.image.height}
                      alt={project.image.alt}
                      sizes="(min-width: 640px) 176px, 200px"
                      className="h-auto w-48 rounded-lg border border-line sm:w-full"
                    />
                  )}
                </div>
              </div>
            </Fade>
          );
        })}
      </div>
    </>
  );
}
