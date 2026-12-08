import { CursorTooltip } from 'components/CursorTooltip';
import etMoneyThumb from 'assets/home/EtMoneyThumb.webp';
import mfThumb from 'assets/home/MFDashboardThumb.webp';
import { playPop, playTap } from 'utils/sound';
import { SectionHeading } from './SectionHeading';
import styles from './Projects.module.css';

const imgSrc = img => img?.src || img;

const projects = [
  {
    title: 'Fixing portfolio trust for millions of mutual fund investors',
    hook: "2–3% of users saw incorrect portfolio data. Backend couldn't fix it. I redesigned the architecture.",
    href: '/projects/mutual-dashboard',
    image: mfThumb,
    imageAlt: 'Mutual fund dashboard screens',
    meta: 'ET Money · Sole designer · Shipped in 2 phases',
    tags: ['Prioritisation', 'Systems thinking', 'End-to-end'],
  },
  {
    title: 'Re-architecting how 10M+ investors discover wealth products',
    hook: "A subscription-first model tanked user sentiment. I rebuilt the app's information architecture and explore experience.",
    href: '/projects/etmoney-home',
    image: etMoneyThumb,
    imageAlt: 'ET Money Explore redesign',
    meta: 'ET Money · Led IA, owned Explore',
    tags: ['Information architecture', '0 → 1', 'Led the IA'],
  },
];

export const Projects = ({ id, sectionRef }) => (
  <section className={styles.showcase} id={id} ref={sectionRef}>
    <SectionHeading icon="works">Selected works</SectionHeading>

    {/* Each card is one link; it opts into the cursor-following pill via
        `data-cursor-tooltip`. */}
    <CursorTooltip as="div" className={styles.list}>
      {projects.map(project => (
        <a
          key={project.href}
          href={project.href}
          className={styles.card}
          data-cursor-tooltip="Read more"
          data-cursor-tooltip-tone="blue"
          onMouseEnter={playPop}
          onClick={playTap}
        >
          <div className={styles.thumb}>
            <img
              className={styles.thumbImage}
              src={imgSrc(project.image)}
              alt={project.imageAlt}
              width={1536}
              height={965}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
            <span className={styles.meta}>{project.meta}</span>
          </div>

          <div className={styles.content}>
            <div className={styles.tags}>
              {project.tags.map(tag => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>

            <div className={styles.textBlock}>
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.hook}>{project.hook}</p>
            </div>
          </div>
        </a>
      ))}
    </CursorTooltip>
  </section>
);
