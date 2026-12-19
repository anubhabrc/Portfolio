import type { Metadata } from 'next';
import PageHeading from '@/components/page-heading';
import SiteFrame from '@/components/site-frame';
import { projects, site } from '@/data/site';

const description = 'Product case studies, experiments, and prototypes.';

export const metadata: Metadata = {
  title: `Projects — ${site.name}`,
  description,
};

export default function ProjectsPage() {
  return (
    <SiteFrame>
      <div className="content-column inner-page">
        <PageHeading title="Projects">
          <p>{description}</p>
        </PageHeading>

        <section className="project-list full-project-list" aria-label="Portfolio projects">
          {projects.map((project) => (
            <article className="project-row" id={project.slug} key={project.slug}>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="project-meta">{project.kicker} · {project.status}</div>
            </article>
          ))}
        </section>
      </div>
    </SiteFrame>
  );
}
