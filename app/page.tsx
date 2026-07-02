import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Card from '@/components/Card';
import { Zap, Globe, Unlock, Sparkles, Usb } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Navbar />

      <div className="page">
        {/* Hero */}
        <section className="hero hero-glow">
          <div style={{ fontSize: '3em', marginBottom: '12px' }}>
            <Sparkles style={{ width: '1em', height: '1em', color: 'var(--accent)' }} />
          </div>
          <h1>
            让每个人都能拥有<br />
            <span className="highlight">自己的AI助手</span>
          </h1>
          <p className="subtitle">
            吞玉AI专注于AI落地赋能，提供OpenClaw开源框架、AI入门指南、品牌全案策划等服务。
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '32px' }}>
            <Link href="/openclaw" className="btn-primary">
              了解OpenClaw
            </Link>
            <Link
              href="/ai-guide"
              style={{
                padding: '10px 24px',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--surface-card)',
                color: 'var(--text-primary)',
                fontSize: '0.95em',
                fontWeight: '600',
                border: '1px solid var(--border-default)',
                display: 'inline-block'
              }}
            >
              AI入门
            </Link>
          </div>

          <div className="hero-stats" style={{ marginTop: '64px' }}>
            <div className="hero-stat">
              <div className="num">13000+</div>
              <div className="label">技能生态</div>
            </div>
            <div className="hero-stat">
              <div className="num">8+</div>
              <div className="label">国产模型</div>
            </div>
            <div className="hero-stat">
              <div className="num">100%</div>
              <div className="label">开源免费</div>
            </div>
          </div>

          {/* 两个产品选择 */}
          <div className="grid-2" style={{ marginTop: '48px', maxWidth: '800px', margin: '48px auto 0' }}>
            <Link
              href="/openclaw"
              className="card"
              style={{
                background: 'var(--surface-card)',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-lg)',
                padding: '28px',
                textDecoration: 'none',
                color: 'inherit',
                transition: 'all 0.2s',
                cursor: 'pointer',
                display: 'block'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
                <div style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--accent-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Zap style={{ width: '26px', height: '26px', color: 'var(--accent)' }} />
                </div>
                <div>
                  <div style={{ fontSize: '1.25em', fontWeight: 'bold', marginBottom: '4px' }}>OpenClaw</div>
                  <div className="text-muted" style={{ fontSize: '0.85em' }}>开源 AI 助手框架</div>
                </div>
              </div>
              <p className="text-muted" style={{ fontSize: '0.85em', lineHeight: '1.6', margin: 0 }}>
                13000+ 技能插件 · 8+ 国产模型 · 完全开源
              </p>
            </Link>

            <Link
              href="/hermes"
              className="card"
              style={{
                background: 'var(--surface-card)',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-lg)',
                padding: '28px',
                textDecoration: 'none',
                color: 'inherit',
                transition: 'all 0.2s',
                cursor: 'pointer',
                display: 'block'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
                <div style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--accent-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Usb style={{ width: '26px', height: '26px', color: 'var(--accent)' }} />
                </div>
                <div>
                  <div style={{ fontSize: '1.25em', fontWeight: 'bold', marginBottom: '4px' }}>Hermes</div>
                  <div className="text-muted" style={{ fontSize: '0.85em' }}>便携版 AI Agent</div>
                </div>
              </div>
              <p className="text-muted" style={{ fontSize: '0.85em', lineHeight: '1.6', margin: 0 }}>
                插上U盘即用 · 数据物理隔离 · 跨平台
              </p>
            </Link>
          </div>
        </section>

        {/* 核心特性 */}
        <section className="section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <span className="overline">核心产品</span>
              <h2>选择适合你的AI助手</h2>
            </div>

            <div className="grid-2" style={{ maxWidth: '800px', margin: '0 auto' }}>
              <Card
                icon={Zap}
                title="OpenClaw框架"
                description="开源AI助手框架，13000+技能插件，支持8+国产模型，完全免费开源"
                href="/openclaw"
              />
              <Card
                icon={Usb}
                title="Hermes便携版"
                description="插上U盘即用的AI Agent，数据物理隔离，跨平台支持，随身携带"
                href="/hermes"
              />
            </div>
          </div>
        </section>

        {/* 其他服务 */}
        <section className="section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <span className="overline">更多服务</span>
              <h2>AI落地赋能</h2>
            </div>

            <div className="grid-3">
              <Card
                icon={Globe}
                title="AI入门指南"
                description="从零开始学习AI，了解各类AI工具，找到最适合你的AI应用场景"
                href="/ai-guide"
              />
              <Card
                icon={Unlock}
                title="企业定制服务"
                description="品牌全案策划、AI电子员工、短视频营销、IP孵化等企业级AI解决方案"
                href="/about"
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section" style={{ textAlign: 'center' }}>
          <div className="container">
            <div
              style={{
                background: 'var(--surface-card)',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-lg)',
                padding: '48px',
                maxWidth: '800px',
                margin: '0 auto'
              }}
            >
              <h2 style={{ marginBottom: '16px' }}>准备好开始AI之旅了吗？</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '1.1em' }}>
                从OpenClaw开始，探索AI的无限可能
              </p>
              <Link href="/openclaw" className="btn-primary">
                立即开始
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
