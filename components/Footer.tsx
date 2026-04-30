import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-elevated)',
      borderTop: '1px solid var(--border-default)',
      padding: '48px 0',
      marginTop: '80px'
    }}>
      <div className="container">
        <div className="grid-4" style={{ gap: '32px' }}>
          {/* 吞玉AI */}
          <div>
            <h3 style={{ marginBottom: '16px' }}>吞玉AI</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9em', lineHeight: '1.6' }}>
              让每个人都能拥有自己的AI助手
            </p>
          </div>

          {/* 产品 */}
          <div>
            <h4 style={{ marginBottom: '16px', fontSize: '0.95em' }}>产品</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><Link href="/openclaw" style={{ color: 'var(--text-muted)', fontSize: '0.9em' }}>OpenClaw</Link></li>
              <li><Link href="/ai-guide" style={{ color: 'var(--text-muted)', fontSize: '0.9em' }}>AI入门</Link></li>
            </ul>
          </div>

          {/* 资源 */}
          <div>
            <h4 style={{ marginBottom: '16px', fontSize: '0.95em' }}>资源</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><a href="#" style={{ color: 'var(--text-muted)', fontSize: '0.9em' }}>文档</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', fontSize: '0.9em' }}>GitHub</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', fontSize: '0.9em' }}>技能市场</a></li>
            </ul>
          </div>

          {/* 联系 */}
          <div>
            <h4 style={{ marginBottom: '16px', fontSize: '0.95em' }}>联系我们</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9em', marginBottom: '8px' }}>
              微信: DX-com7
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9em' }}>
              让AI成为你的生产力工具
            </p>
          </div>
        </div>

        <div style={{
          marginTop: '48px',
          paddingTop: '24px',
          borderTop: '1px solid var(--border-subtle)',
          textAlign: 'center',
          color: 'var(--text-faint)',
          fontSize: '0.85em'
        }}>
          © 2026 吞玉AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
