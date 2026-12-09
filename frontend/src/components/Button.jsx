import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-burgundy text-white hover:bg-maroon',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-white',
  light: 'bg-white text-burgundy hover:bg-mist',                       // for dark backgrounds
  outlineLight: 'border border-white text-white hover:bg-white hover:text-ink', // for dark backgrounds
}

export default function Button({ to, href, variant = 'primary', children, className = '', ...rest }) {
  const cls = `inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 ${variants[variant]} ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>
  return <button className={cls} {...rest}>{children}</button>
}
