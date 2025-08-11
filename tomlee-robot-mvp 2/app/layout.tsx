import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <div className="header">
            <h1 style={{margin:0}}>Markets Probability Dashboard</h1>
            <nav className="nav">
              <Link className="link" href="/">Home</Link>
              <Link className="link" href="/ideas">Ideas</Link>
              <Link className="link" href="/alerts">Alerts</Link>
            </nav>
          </div>
          {children}
          <hr className="div" />
          <div className="small">MVP • Not investment advice.</div>
        </div>
      </body>
    </html>
  );
}
