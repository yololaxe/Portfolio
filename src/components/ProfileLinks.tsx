import styles from "./ProfileLinks.module.css";

const profiles = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/alban-moragny-758714291/",
    path: "M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2zM7.93 19.05H4.97V9.5h2.96v9.55zM6.45 8.19a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44zm12.6 10.86h-2.96V14.4c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.8V9.5h2.83v1.3h.04a3.1 3.1 0 0 1 2.8-1.54c3 0 3.58 1.97 3.58 4.53v5.26z",
  },
  {
    name: "GitHub",
    href: "https://github.com/yololaxe",
    path: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.26-4.55-1.11-4.55-4.95 0-1.09.39-1.99 1.03-2.69-.1-.26-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0 1 12 6.82c.85 0 1.7.11 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.39.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.69-4.57 4.94.36.32.68.92.68 1.85v2.75c0 .26.18.58.69.48A10 10 0 0 0 12 2z",
  },
];

export default function ProfileLinks({ iconsOnly = false }: { iconsOnly?: boolean }) {
  return (
    <div className={iconsOnly ? `${styles.links} ${styles.compact}` : styles.links}>
      {profiles.map(({ name, href, path }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" title={iconsOnly ? name : undefined}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
            <path d={path} />
          </svg>
          <span className={iconsOnly ? "sr-only" : undefined}>{name}</span>
        </a>
      ))}
    </div>
  );
}
