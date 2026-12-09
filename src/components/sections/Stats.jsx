import Container from '../ui/Container';
import Counter from '../ui/Counter';
import { stats } from '../../data/stats';

export default function Stats() {
  return (
    <section className="relative bg-coffee-900 py-14 md:py-20 overflow-hidden">
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />
      <Container className="relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`text-center py-4 ${
                i < stats.length - 1 ? 'lg:border-l lg:border-coffee-800' : ''
              }`}
            >
              <div className="text-3xl md:text-5xl font-bold text-white mb-2">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs md:text-sm text-coffee-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}