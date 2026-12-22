import type { AnchorHTMLAttributes, ReactNode } from 'react'

type ActionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  children: ReactNode
  external?: boolean
}

/** Link shared by project cards and contact methods, with safe external defaults. */
export default function ActionLink({
  href,
  children,
  external = false,
  ...props
}: ActionLinkProps) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      {...props}
    >
      {children}
    </a>
  )
}
