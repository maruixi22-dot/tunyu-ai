'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobile = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-inner">
          <Link href="/" className="nav-brand">
            <img src="/images/logo.png" alt="吞玉AI" style={{ width: '32px', height: '32px', borderRadius: 'var(--radius-sm)' }} />
            <span>吞玉<span style={{ color: 'var(--accent)' }}>AI</span></span>
          </Link>

          <div className="nav-links">
            <Link href="/" className="nav-link">首页</Link>
            <Link href="/install" className="nav-link">一键安装</Link>
            <Link href="/openclaw" className="nav-link">OpenClaw</Link>
            <Link href="/hermes" className="nav-link">Hermes</Link>
            <Link href="/ai-guide" className="nav-link">AI入门</Link>
            <Link href="/about" className="nav-link">关于我们</Link>
          </div>

          <div className="nav-cta-wrap">
            <Link href="/about" className="nav-cta">微信咨询</Link>
          </div>

          <button
            className="nav-hamburger"
            onClick={toggleMobile}
            aria-label="菜单"
          >
            ☰
          </button>
        </div>
      </nav>

      <div className={`nav-mobile ${mobileOpen ? 'open' : ''}`}>
        <Link href="/" onClick={toggleMobile}>首页</Link>
        <Link href="/install" onClick={toggleMobile}>一键安装</Link>
        <Link href="/openclaw" onClick={toggleMobile}>OpenClaw</Link>
        <Link href="/hermes" onClick={toggleMobile}>Hermes</Link>
        <Link href="/ai-guide" onClick={toggleMobile}>AI入门</Link>
        <Link href="/about" onClick={toggleMobile}>关于我们</Link>
      </div>
    </>
  );
}
