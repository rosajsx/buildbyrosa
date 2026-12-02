import type { ComponentPropsWithoutRef } from 'react'
import Link from 'next/link'
import type { MDXComponents } from 'mdx/types'

// Site paths get client-side navigation, other sites open in a new tab,
// and everything else (#anchors, mailto:) stays a plain link.
function PostLink({ href = '', ...props }: ComponentPropsWithoutRef<'a'>) {
  if (href.startsWith('/')) return <Link href={href} {...props} />
  if (/^https?:\/\//.test(href)) return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
  return <a href={href} {...props} />
}

// Required by @next/mdx. Post typography lives in `.prose` (globals.css).
const components: MDXComponents = { a: PostLink }

export function useMDXComponents(): MDXComponents {
  return components
}
