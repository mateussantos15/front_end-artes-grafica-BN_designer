import { Link } from 'react-router-dom';

/** variant: 'outline' | 'primary' | 'dark'. Com `to` vira link; sem `to`, botão. */
export default function Button({ variant = 'outline', to, className = '', children, ...rest }) {
  const classes = `btn btn--${variant} ${className}`.trim();
  if (to) return <Link to={to} className={classes} {...rest}>{children}</Link>;
  return <button type="button" className={classes} {...rest}>{children}</button>;
}
