import Link from 'next/link'

interface ButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  type?: 'button' | 'submit'
}

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-dark',
  secondary: 'bg-white text-brand hover:bg-neutral-50',
  outline: 'border-2 border-brand text-brand hover:bg-brand hover:text-white',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
}: ButtonProps) {
  const base = `inline-flex items-center justify-center font-semibold rounded-xl transition-colors duration-200 ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return <Link href={href} className={base}>{children}</Link>
  }

  return (
    <button type={type} onClick={onClick} className={base}>
      {children}
    </button>
  )
}
