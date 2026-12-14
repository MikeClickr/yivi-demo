import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';

/**
 * Koppelt ADS-linkcomponenten (die `href` doorgeven) aan React Router (die `to` verwacht).
 * Gebruik: <StandaloneLink href="/pad" linkComponent={AppLink}>
 */
export const AppLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(
  ({ href = '/', ...rest }, ref) => <Link ref={ref} to={href} {...rest} />,
);
AppLink.displayName = 'AppLink';
