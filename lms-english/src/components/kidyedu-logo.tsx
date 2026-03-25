import type { MouseEvent } from 'react';
import { RocketOutlined } from '@ant-design/icons';
import { Link, useLocation } from 'react-router-dom';
import classNames from 'classnames';

export interface KidyEduLogoProps {
  /** Đích điều hướng (vd: `/`, `/user/dashboard`) */
  to: string;
  className?: string;
  iconClassName?: string;
  textClassName?: string;
}

function normalizePath(p: string) {
  const t = p.replace(/\/$/, '') || '/';
  return t;
}

/**
 * Logo thương hiệu thống nhất: rocket xanh + chữ KidyEdu (đồng bộ với trang chủ marketing).
 * Khi đã ở đúng trang đích, bấm logo vẫn có phản hồi (cuộn lên đầu trang).
 */
export function KidyEduLogo({ to, className, iconClassName, textClassName }: KidyEduLogoProps) {
  const location = useLocation();
  const isSameRoute = normalizePath(location.pathname) === normalizePath(to);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (isSameRoute) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <Link
      to={to}
      onClick={handleClick}
      className={classNames(
        'relative z-10 inline-flex items-center gap-2 shrink-0 font-bold no-underline hover:opacity-90 transition-opacity pointer-events-auto',
        className,
      )}
    >
      <RocketOutlined
        className={classNames('text-[22px] sm:text-2xl', iconClassName ?? 'text-blue-600')}
        aria-hidden
      />
      <span
        className={classNames(
          'text-base sm:text-lg tracking-tight',
          textClassName ?? 'text-blue-600',
        )}
        style={{ fontFamily: "'Fredoka', sans-serif" }}
      >
        KidyEdu
      </span>
    </Link>
  );
}
