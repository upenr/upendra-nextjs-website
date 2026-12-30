import { site } from 'content/site';

export function Footer() {
  const { linkedin, github } = site.links;
  const link = 'text-muted transition-colors hover:text-fg';

  return (
    <footer className="mt-32 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-8 text-sm text-muted">
      <p>
        © {new Date().getFullYear()} {site.name}
      </p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        <li>
          <a className={link} href={linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </li>
        <li>
          <a className={link} href={github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
      </ul>
    </footer>
  );
}
