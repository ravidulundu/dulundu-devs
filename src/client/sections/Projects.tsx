import { motion } from 'framer-motion';
import type { TFunction } from 'i18next';
import { ArrowRight, ExternalLink, Github, Loader2, Star } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '../../components/atoms/Badge';
import { Button } from '../../components/atoms/Button';
import { Container } from '../../components/atoms/Container';
import { GlassCard } from '../../components/atoms/GlassCard';
import { Heading } from '../../components/atoms/Heading';
import { useMultipleGitHubRepos } from '../../hooks/useGitHubRepo';
import {
  ANIMATION_DELAY,
  MAX_VISIBLE_TECHNOLOGIES,
  MIN_PROJECTS_FOR_VIEW_ALL,
} from '../../lib/constants';
import { getSlugFromConfig, projectConfigs } from '../../lib/data/projects';
import { formatTopics, sanitizeUrl, type GitHubRepo } from '../../lib/github';

export function Projects(): React.ReactElement {
  const { t } = useTranslation();
  const { lang } = useParams<{ lang: string }>();

  const featuredConfigs = projectConfigs.filter((p) => p.featured);
  const githubUrls = featuredConfigs.map((p) => p.githubUrl);
  const { repos, loading } = useMultipleGitHubRepos(githubUrls);

  return (
    <section id='projects' className='py-20 sm:py-28'>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Heading as='h2' className='text-center mb-12'>
            {t('projects.title')}
          </Heading>

          <ProjectsContent
            loading={loading}
            configs={featuredConfigs}
            repos={repos}
            lang={lang}
            translate={t}
          />

          {projectConfigs.length > MIN_PROJECTS_FOR_VIEW_ALL && (
            <div className='text-center mt-10'>
              <Button variant='secondary'>
                {t('projects.viewAll')}
                <ArrowRight className='w-4 h-4' />
              </Button>
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}

interface ProjectsContentProps {
  loading: boolean;
  configs: typeof projectConfigs;
  repos: Map<string, GitHubRepo>;
  lang: string | undefined;
  translate: TFunction;
}

function ProjectsContent({
  loading,
  configs,
  repos,
  lang,
  translate,
}: ProjectsContentProps): React.ReactElement {
  if (loading) {
    return <ProjectsLoadingState />;
  }

  return (
    <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
      {configs.map((config, index) => (
        <ProjectCard
          key={config.id}
          config={config}
          repoData={repos.get(config.githubUrl)}
          index={index}
          lang={lang}
          translate={translate}
        />
      ))}
    </div>
  );
}

function ProjectsLoadingState(): React.ReactElement {
  return (
    <div className='flex items-center justify-center py-16'>
      <Loader2 className='w-8 h-8 text-primary animate-spin' />
    </div>
  );
}

interface ProjectCardProps {
  config: (typeof projectConfigs)[number];
  repoData: GitHubRepo | undefined;
  index: number;
  lang: string | undefined;
  translate: TFunction;
}

function ProjectCard({
  config,
  repoData,
  index,
  lang,
  translate,
}: ProjectCardProps): React.ReactElement {
  const projectData = useProjectData(config, repoData, translate);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * ANIMATION_DELAY.stagger }}
    >
      <GlassCard hover className='h-full flex flex-col overflow-hidden'>
        <ProjectCardImage name={projectData.name} />
        <ProjectCardBody
          projectData={projectData}
          config={config}
          repoData={repoData}
          lang={lang}
          translate={translate}
        />
      </GlassCard>
    </motion.div>
  );
}

interface ProjectData {
  name: string;
  slug: string;
  description: string;
  technologies: string[];
}

function useProjectData(
  config: (typeof projectConfigs)[number],
  repoData: GitHubRepo | undefined,
  translate: TFunction,
): ProjectData {
  const slug = getSlugFromConfig(config);
  const name = repoData?.name || slug;
  const description = repoData?.description || String(translate('projects.noDescription'));
  const technologies = repoData?.topics ? formatTopics(repoData.topics) : [];

  if (repoData?.language && !technologies.includes(repoData.language)) {
    technologies.unshift(repoData.language);
  }

  return { name, slug, description, technologies };
}

interface ProjectCardBodyProps {
  projectData: ProjectData;
  config: (typeof projectConfigs)[number];
  repoData: GitHubRepo | undefined;
  lang: string | undefined;
  translate: TFunction;
}

function ProjectCardBody({
  projectData,
  config,
  repoData,
  lang,
  translate,
}: ProjectCardBodyProps): React.ReactElement {
  return (
    <div className='p-6 flex-1 flex flex-col'>
      <ProjectCardHeader name={projectData.name} stars={repoData?.stargazers_count} />
      <p className='text-gray-400 text-sm mb-4 flex-1 line-clamp-2'>{projectData.description}</p>
      <ProjectCardTechnologies technologies={projectData.technologies} />
      <ProjectCardLinks
        githubUrl={config.githubUrl}
        liveUrl={sanitizeUrl(config.liveUrl) || sanitizeUrl(repoData?.homepage) || undefined}
        slug={projectData.slug}
        lang={lang}
        translate={translate}
      />
    </div>
  );
}

function ProjectCardImage({ name }: { name: string }): React.ReactElement {
  return (
    <div className='aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center'>
      <span className='text-4xl font-mono text-primary/50'>{name.charAt(0).toUpperCase()}</span>
    </div>
  );
}

function ProjectCardHeader({
  name,
  stars,
}: {
  name: string;
  stars?: number | undefined;
}): React.ReactElement {
  return (
    <div className='flex items-center justify-between mb-2'>
      <h3 className='text-xl font-semibold text-white'>{name}</h3>
      {stars !== undefined && stars > 0 && (
        <div className='flex items-center gap-1 text-yellow-500 text-sm'>
          <Star className='w-4 h-4 fill-current' />
          <span>{stars}</span>
        </div>
      )}
    </div>
  );
}

function ProjectCardTechnologies({ technologies }: { technologies: string[] }): React.ReactElement {
  return (
    <div className='flex flex-wrap gap-2 mb-4'>
      {technologies.slice(0, MAX_VISIBLE_TECHNOLOGIES).map((tech) => (
        <Badge key={tech} size='sm'>
          {tech}
        </Badge>
      ))}
    </div>
  );
}

interface ProjectCardLinksProps {
  githubUrl: string;
  liveUrl?: string | undefined;
  slug: string;
  lang: string | undefined;
  translate: TFunction;
}

function ProjectCardLinks({
  githubUrl,
  liveUrl,
  slug,
  lang,
  translate,
}: ProjectCardLinksProps): React.ReactElement {
  return (
    <div className='flex items-center gap-3'>
      <a
        href={githubUrl}
        target='_blank'
        rel='noopener noreferrer'
        className='p-2 text-gray-400 hover:text-white transition-colors'
      >
        <Github className='w-5 h-5' />
      </a>
      {liveUrl && (
        <a
          href={liveUrl}
          target='_blank'
          rel='noopener noreferrer'
          className='p-2 text-gray-400 hover:text-primary transition-colors'
        >
          <ExternalLink className='w-5 h-5' />
        </a>
      )}
      <Link
        to={`/${lang}/projects/${slug}`}
        className='ml-auto text-primary text-sm font-medium flex items-center gap-1 hover:underline'
      >
        {translate('projects.viewProject')}
        <ArrowRight className='w-4 h-4' />
      </Link>
    </div>
  );
}
