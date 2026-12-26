import HomeHero from '../components/HomeHero';
import SEO from '../components/SEO';

export default function Home() {
  return <>
    <SEO
      title="Home"
      description="Creative technologist, game developer, and content creator sharing travel vlogs, Erasmus scholarship guides, Unity games, and AI-powered digital experiences."
    />
    <HomeHero />
  </>;
}
