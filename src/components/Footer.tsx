import T from './T'

export default function Footer() {
  return (
    <footer className="site-footer panel">
      <div className="footer-inner label">
        <a href="https://github.com/rosajsx" target="_blank" rel="noopener noreferrer">GitHub</a>
        <span><T k="footer_copy" /></span>
        <a href="https://www.linkedin.com/in/lucrosa/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </footer>
  )
}
