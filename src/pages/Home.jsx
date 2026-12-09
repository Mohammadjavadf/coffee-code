import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import Stats from '../components/sections/Stats';
import Portfolio from '../components/sections/Portfolio';
import Testimonials from '../components/sections/Testimonials';
import LatestBlog from '../components/sections/LatestBlog';
import Process from '../components/sections/Process';
import CTASection from '../components/sections/CTASection';
import SEO from '../components/ui/SEO';
export default function Home() {
  return (
        <div className="bg-white">
      <SEO 
        title="طراحی سایت، وردپرس و سئو"
        description="Coffee Code؛ تیم متخصص طراحی سایت، وردپرس، برنامه‌نویسی و سئو. از یک فنجان قهوه تا حضور دیجیتال حرفه‌ای کسب‌وکار شما."
        path="/"
      />
      <Hero />
      <Services />
      <Stats />
      <Process bg="coffee" /> 
      <Portfolio />
      <Testimonials />
      <LatestBlog />
      <CTASection />
    </div>
  );
}