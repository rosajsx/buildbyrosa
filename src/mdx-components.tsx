import type { MDXComponents } from 'mdx/types'

// Required by @next/mdx. Post typography lives in `.prose` (globals.css).
const components: MDXComponents = {
  a: ({ href = '', ...props }) =>
    /^https?:\/\//.test(href)
      ? <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
      : <a href={href} {...props} />,
}

export function useMDXComponents(): MDXComponents {
  return components
}
