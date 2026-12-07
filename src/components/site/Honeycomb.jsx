import Link from 'next/link';

// "What we do" honeycomb: Zyventa in the center, the six things a product needs around it.
const CELLS = [
  { title: 'Zyventa products', sub: '29 products, 46 SKUs', color: '#0A2496', href: '/our-range-products', x: 469.3, y: 300.0, d: 'M543.8,257.0 L543.8,343.0 L469.3,386.0 L394.9,343.0 L394.9,257.0 L469.3,214.0Z' },
  { title: 'Regulatory', sub: 'Registration & safety', color: '#1638AE', href: null, x: 389.7, y: 438.0, d: 'M464.2,395.0 L464.2,481.0 L389.7,524.0 L315.2,481.0 L315.2,395.0 L389.7,352.0Z' },
  { title: 'Manufacturing', sub: 'International standards', color: '#2A54C4', href: '/about-us/partners', x: 230.3, y: 438.0, d: 'M304.8,395.0 L304.8,481.0 L230.3,524.0 L155.8,481.0 L155.8,395.0 L230.3,352.0Z' },
  { title: 'Distribution', sub: 'MOH-approved stores', color: '#4170D2', href: '/about-us/locations', x: 150.7, y: 300.0, d: 'M225.1,257.0 L225.1,343.0 L150.7,386.0 L76.2,343.0 L76.2,257.0 L150.7,214.0Z' },
  { title: 'Medical & sales', sub: 'Doctors & pharmacies', color: '#1638AE', href: null, x: 230.3, y: 162.0, d: 'M304.8,119.0 L304.8,205.0 L230.3,248.0 L155.8,205.0 L155.8,119.0 L230.3,76.0Z' },
  { title: 'E-commerce', sub: 'Amazon · noon · Trendyol', color: '#3A64CC', href: '/online-store', x: 389.7, y: 162.0, d: 'M464.2,119.0 L464.2,205.0 L389.7,248.0 L315.2,205.0 L315.2,119.0 L389.7,76.0Z' },
];

export default function Honeycomb({ className = '' }) {
  return (
    <svg viewBox="58 64 504 472" className={className} role="img" aria-labelledby="hc-title">
      <title id="hc-title">
        Zyventa at the center of Zyventa products, regulatory affairs, manufacturing, distribution, medical and sales teams and e-commerce
      </title>
      <path d="M384.5,257.0 L384.5,343.0 L310.0,386.0 L235.5,343.0 L235.5,257.0 L310.0,214.0Z" fill="#fff" stroke="rgb(var(--c-logo-navy))" strokeWidth="3" />
      <text x="310" y="300" textAnchor="middle" dominantBaseline="central" className="font-display" style={{ fontSize: 28, fill: 'rgb(var(--c-logo-navy))' }}>Zyventa</text>
      {CELLS.map((c) => {
        const cell = (
          <>
            <path d={c.d} fill={c.color} className="transition-opacity duration-200 group-hover:opacity-90" />
            {c.title.length > 13 && c.title.includes(' ') ? (
              <text x={c.x} y={c.y} textAnchor="middle" className="font-nav uppercase" style={{ fontSize: 14.5, fontWeight: 600, letterSpacing: '0.06em', fill: '#fff' }}>
                <tspan x={c.x} dy="-0.25em">{c.title.slice(0, c.title.indexOf(' '))}</tspan>
                <tspan x={c.x} dy="1.2em">{c.title.slice(c.title.indexOf(' ') + 1)}</tspan>
              </text>
            ) : (
              <text x={c.x} y={c.y} textAnchor="middle" dominantBaseline="central" className="font-nav uppercase" style={{ fontSize: 14.5, fontWeight: 600, letterSpacing: '0.06em', fill: '#fff' }}>{c.title}</text>
            )}
          </>
        );
        return c.href ? (
          <Link key={c.title} href={c.href} className="group" aria-label={`${c.title}: ${c.sub}`}>{cell}</Link>
        ) : (
          <g key={c.title}>{cell}</g>
        );
      })}
    </svg>
  );
}
