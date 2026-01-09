import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, ExternalLink, Github, Loader2, Star } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Badge } from '../../components/atoms/Badge';
import { Button } from '../../components/atoms/Button';
import { Container } from '../../components/atoms/Container';
import { GlassCard } from '../../components/atoms/GlassCard';
import { Heading } from '../../components/atoms/Heading';
import { useGitHubRepo } from '../../hooks/useGitHubRepo';
import { getSlugFromConfig, projectConfigs } from '../../lib/data/projects';
import { sanitizeUrl, type GitHubRepo } from '../../lib/github';

export function ProjectDetail(): React.ReactElement {
  const { slug, lang } = useParams<{ slug: string; lang: string }>();

  const config = projectConfigs.find((p) => getSlugFromConfig(p) === slug);

  if (!config) {
    return <Navigate to={`/${lang}`} replace />;
  }

  return <ProjectDetailContent config={config} lang={lang} />;
}

interface ProjectDetailContentProps {
  config: (typeof projectConfigs)[number];
  lang: string | undefined;
}

function ProjectDetailContent({ config, lang }: ProjectDetailContentProps): React.ReactElement {
  const { data, loading, technologies } = useGitHubRepo(config.githubUrl);

  if (loading) {
    return <ProjectDetailLoading lang={lang} />;
  }

  return <ProjectDetailView config={config} data={data} technologies={technologies} lang={lang} />;
}

interface ProjectDetailViewProps {
  config: (typeof projectConfigs)[number];
  data: GitHubRepo | null;
  technologies: string[];
  lang: string | undefined;
}

interface ProjectDetailBodyProps {
  config: (typeof projectConfigs)[number];
  data: GitHubRepo | null;
  technologies: string[];
  lang: string | undefined;
  name: string;
  description: string;
  liveUrl: string | undefined;
}

function ProjectDetailBody({
  config,
  data,
  technologies,
  lang,
  name,
  description,
  liveUrl,
}: ProjectDetailBodyProps): React.ReactElement {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <BackLink lang={lang} />
      <ProjectHeroImage name={name} />
      <ProjectHeader
        name={name}
        stars={data?.stargazers_count}
        githubUrl={config.githubUrl}
        liveUrl={liveUrl}
      />
      <ProjectDescription description={description} />
      <ProjectTechnologies technologies={technologies} />
      <ProjectMeta
        createdAt={data?.created_at}
        updatedAt={data?.updated_at}
        forks={data?.forks_count}
      />
    </motion.div>
  );
}

function ProjectDetailView({
  config,
  data,
  technologies,
  lang,
}: ProjectDetailViewProps): React.ReactElement {
  const { t } = useTranslation();
  const name = data?.name || getSlugFromConfig(config);
  const description = data?.description || String(t('projects.noDescription'));
  const liveUrl = sanitizeUrl(config.liveUrl) || sanitizeUrl(data?.homepage) || undefined;

  return (
    <div className='pt-24 pb-16'>
      <Container size='md'>
        <ProjectDetailBody
          config={config}
          data={data}
          technologies={technologies}
          lang={lang}
          name={name}
          description={description}
          liveUrl={liveUrl}
        />
      </Container>
    </div>
  );
}

function ProjectDetailLoading({ lang }: { lang: string | undefined }): React.ReactElement {
  return (
    <div className='pt-24 pb-16'>
      <Container size='md'>
        <BackLink lang={lang} />
        <div className='flex items-center justify-center py-32'>
          <Loader2 className='w-8 h-8 text-primary animate-spin' />
        </div>
      </Container>
    </div>
  );
}

function BackLink({ lang }: { lang: string | undefined }): React.ReactElement {
  const { t } = useTranslation();

  return (
    <Link
      to={`/${lang}`}
      className='inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8'
    >
      <ArrowLeft className='w-4 h-4' />
      {t('notFound.backHome')}
    </Link>
  );
}

function ProjectHeroImage({ name }: { name: string }): React.ReactElement {
  return (
    <div className='aspect-video rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-gray-800 flex items-center justify-center mb-8'>
      <span className='text-8xl font-mono text-primary/30'>{name.charAt(0).toUpperCase()}</span>
    </div>
  );
}

interface ProjectHeaderProps {
  name: string;
  stars?: number | undefined;
  githubUrl: string;
  liveUrl?: string | undefined;
}

function ProjectHeader({
  name,
  stars,
  githubUrl,
  liveUrl,
}: ProjectHeaderProps): React.ReactElement {
  return (
    <div className='flex flex-wrap items-center gap-4 mb-6'>
      <div className='flex items-center gap-3'>
        <Heading as='h1'>{name}</Heading>
        <ProjectStars stars={stars} />
      </div>
      <ProjectHeaderButtons githubUrl={githubUrl} liveUrl={liveUrl} />
    </div>
  );
}

function ProjectStars({ stars }: { stars?: number | undefined }): React.ReactElement | null {
  if (stars === undefined || stars <= 0) return null;

  return (
    <div className='flex items-center gap-1 text-yellow-500'>
      <Star className='w-5 h-5 fill-current' />
      <span className='font-medium'>{stars}</span>
    </div>
  );
}

function ProjectHeaderButtons({
  githubUrl,
  liveUrl,
}: {
  githubUrl: string;
  liveUrl?: string | undefined;
}): React.ReactElement {
  const { t } = useTranslation();

  return (
    <div className='flex gap-2 ml-auto'>
      <a href={githubUrl} target='_blank' rel='noopener noreferrer'>
        <Button variant='secondary' size='sm'>
          <Github className='w-4 h-4' />
          {t('projects.github')}
        </Button>
      </a>
      {liveUrl && (
        <a href={liveUrl} target='_blank' rel='noopener noreferrer'>
          <Button size='sm'>
            <ExternalLink className='w-4 h-4' />
            {t('projects.liveDemo')}
          </Button>
        </a>
      )}
    </div>
  );
}

function ProjectDescription({ description }: { description: string }): React.ReactElement {
  return (
    <GlassCard className='p-8 mb-8'>
      <p className='text-gray-300 text-lg leading-relaxed'>{description}</p>
    </GlassCard>
  );
}

function ProjectTechnologies({ technologies }: { technologies: string[] }): React.ReactElement {
  const { t } = useTranslation();

  if (technologies.length === 0) return <></>;

  return (
    <div className='mb-8'>
      <h2 className='text-lg font-semibold text-white mb-4'>{t('projects.technologies')}</h2>
      <div className='flex flex-wrap gap-2'>
        {technologies.map((tech) => (
          <Badge key={tech} variant='primary' size='md'>
            {tech}
          </Badge>
        ))}
      </div>
    </div>
  );
}

interface ProjectMetaProps {
  createdAt?: string | undefined;
  updatedAt?: string | undefined;
  forks?: number | undefined;
}

function ProjectMeta({ createdAt, updatedAt, forks }: ProjectMetaProps): React.ReactElement {
  const { t } = useTranslation();

  const formatDate = (dateStr: string): string =>
    new Date(dateStr).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
    });

  return (
    <div className='flex flex-wrap items-center gap-6 text-gray-500 text-sm'>
      {createdAt && (
        <div className='flex items-center gap-2'>
          <Calendar className='w-4 h-4' />
          <span>
            {t('projects.created')}: {formatDate(createdAt)}
          </span>
        </div>
      )}
      {updatedAt && (
        <div className='flex items-center gap-2'>
          <Calendar className='w-4 h-4' />
          <span>
            {t('projects.updated')}: {formatDate(updatedAt)}
          </span>
        </div>
      )}
      {forks !== undefined && forks > 0 && (
        <div className='flex items-center gap-2'>
          <Github className='w-4 h-4' />
          <span>{forks} forks</span>
        </div>
      )}
    </div>
  );
}
