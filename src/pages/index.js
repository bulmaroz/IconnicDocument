import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className={styles.heroTitle}>
          {siteConfig.title}
        </Heading>
        <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className={clsx('button button--lg', styles.heroButton)}
            to="/docs/api/alertas">
            Ir a la Documentación 👉
          </Link>
        </div>
      </div>
    </header>
  );
}

function HomepageFeatures() {
  const features = [
    {
      title: 'Heart Rate',
      description: 'Each metric you select reveals real-time insights and visuals that help you understand your body\'s rhythm and recovery.',
      icon: '❤️',
      metric: '130 BPM',
      subtitle: 'Are you training?'
    },
    {
      title: 'Stay sharp get Notified',
      description: 'Move smart. Real-time alerts that keep you informed and in control from workout feedback to health warnings.',
      icon: '🔔',
      metric: 'Hydration 45%',
      subtitle: 'Critical hydration level'
    },
    {
      title: 'Iconnics',
      description: 'Measuring Your Limits.',
      icon: '📱',
      metric: '',
      subtitle: ''
    }
  ];

  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.featureGrid}>
          {features.map((feature, idx) => (
            <div key={idx} className={styles.featureCard}>
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              {feature.metric && <div className={styles.featureMetric}>{feature.metric}</div>}
              {feature.subtitle && <div className={styles.featureSubtitle}>{feature.subtitle}</div>}
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Documentación`}
      description="Documentación completa del Backend de Iconnics">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
