import { Footer } from 'components/Footer';
import { Meta } from 'components/Meta';
import { StructuredData, personSchema } from 'components/StructuredData';
import { useReveal } from 'components/Reveal';
import { useRef } from 'react';
import { Hero } from './Hero';
import { Journal } from './Journal';
import { Projects } from './Projects';
import { WorkGallery } from './WorkGallery';
import { useScrollTracking } from 'hooks/useScrollTracking';
import styles from './Home.module.css';

const DESCRIPTION =
  'Ritu Bhangale, product designer in Indian fintech. Case studies on portfolio dashboards, investment flows, and product discovery for millions of investors.';
const OG_IMAGE_ALT =
  'Ritu Bhangale, product designer, portfolio site preview with a potted plant';

export const Home = () => {
  const introRef = useRef();
  const projectsRef = useRef();
  const galleryRef = useRef();
  const funRef = useRef();

  // Track when user scrolls to sections
  useScrollTracking(galleryRef, 'Work Gallery Section');
  useScrollTracking(funRef, 'Fun Section');

  // Each section below the hero rises into view block by block.
  useReveal(projectsRef);
  useReveal(galleryRef);
  useReveal(funRef);

  return (
    <>
      <Meta
        title="Product Designer"
        description={DESCRIPTION}
        ogImageAlt={OG_IMAGE_ALT}
      />
      <StructuredData id="person" data={personSchema({ description: DESCRIPTION })} />

      <div className={styles.pageLayer}>
        <Hero id="intro" sectionRef={introRef} />
        {/* Every section below sits in one 768px column, 160px apart. */}
        <div className={styles.column}>
          <Projects id="projects" sectionRef={projectsRef} />
          <WorkGallery id="gallery" sectionRef={galleryRef} />
          <Journal id="fun" sectionRef={funRef} />
        </div>
      </div>
      <Footer className={styles.footer} />
    </>
  );
};
