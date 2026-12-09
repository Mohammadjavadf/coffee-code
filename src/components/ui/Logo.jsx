import { Link } from 'react-router-dom';

export default function Logo({ variant = 'light', size = 'md' }) {
  const sizes = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-14',
  };

  // تعیین رنگ متن بر اساس تم (روشن یا تیره)
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#0f172a]';
  const codeColor = variant === 'dark' ? 'text-orange-500' : 'text-orange-500'; // رنگ Code

  return (
    <Link to="/" className={`flex items-center gap-3 group ${sizes[size]}`}>
      {/* آیکون SVG */}
      <svg
        viewBox="0 0 100 100"
        className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* بخارها */}
        <path d="M30 15 Q25 25 30 35" stroke="#6366f1" strokeWidth="5" strokeLinecap="round" />
        <path d="M50 10 Q45 20 50 30" stroke="#6366f1" strokeWidth="5" strokeLinecap="round" />
        <path d="M70 15 Q65 25 70 35" stroke="#6366f1" strokeWidth="5" strokeLinecap="round" />

        {/* دسته فنجان */}
        <path
          d="M75 55 H85 C92 55 92 75 85 75 H75"
          stroke="#f59e0b"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* بدنه فنجان */}
        <path
          d="M20 45 H75 V70 C75 85 60 85 45 85 C30 85 20 85 20 70 V45 Z"
          fill="#f59e0b"
        />

        {/* آیکون کد داخل فنجان */}
        <path
          d="M40 60 L32 67 L40 74 M55 60 L63 67 L55 74 M50 57 L45 77"
          stroke="#0f172a"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* پایه فنجان (خط) */}
        <rect x="15" y="88" width="65" height="5" rx="2.5" fill="#cbd5e1" />
      </svg>

      {/* متن لوگو */}
      <span className={`font-black tracking-tight ${textColor} leading-none flex items-center gap-1.5`} style={{ fontSize: '1.2em' }}>
        Coffee
        <span className={codeColor}>Code</span>
      </span>
    </Link>
  );
}