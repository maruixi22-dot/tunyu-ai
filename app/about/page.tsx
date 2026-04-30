'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Building2,
  Phone,
  Video,
  Bot,
  Palette,
  Film,
  Sparkle,
  Briefcase,
  Target,
  Zap,
  Handshake,
  CheckCircle,
  Lock,
  Rocket
} from 'lucide-react';

export default function AboutPage() {
  const [activeSection, setActiveSection] = useState('about');

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="container">
          {/* Hero */}
          <section className="hero hero-glow" style={{ paddingBottom: '40px' }}>
            <div style={{ marginBottom: '16px' }}>
              <img src="/images/logo.png" alt="吞玉AI" style={{ width: '56px', height: '56px', borderRadius: 'var(--radius-sm)' }} />
            </div>
            <h1>AI 落地，不止于工具</h1>
            <p className="text-muted" style={{ maxWidth: '700px', margin: '0 auto', lineHeight: '1.8', fontSize: '1.05em' }}>
              吞玉创意研究院 — 从需求诊断到落地陪跑的完整 AI 解决方案<br />
              技术 → 业务流程 → 商业价值，一站搞定
            </p>
          </section>

          {/* 侧边栏布局 */}
          <div className="sidebar-layout">
            {/* 侧边栏菜单 */}
            <aside className="sidebar">
              <div className="sidebar-menu">
                <div
                  className={`sidebar-item ${activeSection === 'about' ? 'active' : ''}`}
                  onClick={() => setActiveSection('about')}
                >
                  <Building2 style={{ width: '18px', height: '18px' }} />
                  <span>关于我们</span>
                </div>
                <div
                  className={`sidebar-item ${activeSection === 'contact' ? 'active' : ''}`}
                  onClick={() => setActiveSection('contact')}
                >
                  <Phone style={{ width: '18px', height: '18px' }} />
                  <span>联系我们</span>
                </div>
              </div>
            </aside>

            {/* 内容区域 */}
            <div className="sidebar-main">
              {activeSection === 'about' && (
                <div className="sidebar-content active">
                  {/* 六大业务线 */}
                  <section className="section-sm">
                    <h2>六大业务线</h2>
                    <div className="grid-2">
                      <div className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                        <Video style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <span style={{ color: 'var(--accent)', fontWeight: '600' }}>AI 自媒体矩阵</span>
                        <p className="card-desc" style={{ marginTop: '12px', marginBottom: '12px' }}>
                          从选题、脚本、剪辑到发布的全链路 AI 自媒体运营。持续优化
                          <strong style={{ color: 'var(--text-primary)' }}> 写 → 剪 → 运 → 回 </strong>
                          的内容闭环。
                        </p>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <span className="tag">AI脚本生成</span>
                          <span className="tag">自动剪辑</span>
                          <span className="tag">数据复盘</span>
                        </div>
                      </div>

                      <div className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                        <Bot style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <span style={{ color: 'var(--accent)', fontWeight: '600' }}>AI 电子员工</span>
                        <p className="card-desc" style={{ marginTop: '12px', marginBottom: '12px' }}>
                          打造企业专属 AI 员工，视频生成、自动剪辑、进销存管理、自动排期，自动化整个工作流。
                        </p>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <span className="tag">视频生成</span>
                          <span className="tag">自动剪辑</span>
                          <span className="tag">进销存</span>
                          <span className="tag">工作流</span>
                        </div>
                      </div>

                      <div className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                        <Palette style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <span style={{ color: 'var(--accent)', fontWeight: '600' }}>品牌全案策划</span>
                        <p className="card-desc" style={{ marginTop: '12px', marginBottom: '12px' }}>
                          从品牌定位到视觉设计，从传播策略到落地执行的全方位品牌服务。
                        </p>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <span className="tag">品牌定位</span>
                          <span className="tag">视觉设计</span>
                          <span className="tag">传播策略</span>
                        </div>
                      </div>

                      <div className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                        <Film style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <span style={{ color: 'var(--accent)', fontWeight: '600' }}>短视频营销</span>
                        <p className="card-desc" style={{ marginTop: '12px', marginBottom: '12px' }}>
                          AI 赋能的短视频内容生产，从创意到成片的全流程服务。起号不如起人，打造有传播力的内容。
                        </p>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <span className="tag">创意策划</span>
                          <span className="tag">AI剪辑</span>
                          <span className="tag">账号运营</span>
                        </div>
                      </div>

                      <div className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                        <Sparkle style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <span style={{ color: 'var(--accent)', fontWeight: '600' }}>IP 孵化</span>
                        <p className="card-desc" style={{ marginTop: '12px', marginBottom: '12px' }}>
                          从人设定位到内容矩阵，打造有生命力的个人/品牌 IP。
                        </p>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <span className="tag">人设定位</span>
                          <span className="tag">内容矩阵</span>
                          <span className="tag">商业变现</span>
                        </div>
                      </div>

                      <div className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                        <Briefcase style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <span style={{ color: 'var(--accent)', fontWeight: '600' }}>企业深度咨询</span>
                        <p className="card-desc" style={{ marginTop: '12px', marginBottom: '12px' }}>
                          深入企业业务场景，定制 AI 落地方案。重点不在于买工具，而在于技术到商业价值的"淬火过程"。
                        </p>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <span className="tag">需求诊断</span>
                          <span className="tag">方案定制</span>
                          <span className="tag">落地陪跑</span>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* 合作流程 */}
                  <section className="section-sm">
                    <h2>合作流程</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: 'var(--accent)',
                            color: '#08090a',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.2em'
                          }}>1</div>
                          <div>
                            <div style={{ fontWeight: 'bold', fontSize: '1.1em', marginBottom: '4px' }}>需求诊断</div>
                            <div className="text-muted">了解你的业务场景，找到 AI 最能发挥价值的切入点</div>
                          </div>
                        </div>
                      </div>
                      <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: 'var(--accent)',
                            color: '#08090a',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.2em'
                          }}>2</div>
                          <div>
                            <div style={{ fontWeight: 'bold', fontSize: '1.1em', marginBottom: '4px' }}>方案设计</div>
                            <div className="text-muted">根据需求定制 AI 落地方案，明确投入产出比</div>
                          </div>
                        </div>
                      </div>
                      <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: 'var(--accent)',
                            color: '#08090a',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.2em'
                          }}>3</div>
                          <div>
                            <div style={{ fontWeight: 'bold', fontSize: '1.1em', marginBottom: '4px' }}>落地实施</div>
                            <div className="text-muted">技术部署 + 流程对接 + 团队培训，全程陪跑</div>
                          </div>
                        </div>
                      </div>
                      <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: 'var(--accent)',
                            color: '#08090a',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.2em'
                          }}>4</div>
                          <div>
                            <div style={{ fontWeight: 'bold', fontSize: '1.1em', marginBottom: '4px' }}>持续优化</div>
                            <div className="text-muted">数据复盘、效果追踪、持续迭代优化</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* 为什么选择吞玉 */}
                  <section className="section-sm">
                    <h2>为什么选择吞玉 AI？</h2>
                    <div className="grid-3">
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Target style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                        <h4>实战派</h4>
                        <p className="text-muted" style={{ fontSize: '0.88em', marginTop: '8px' }}>不是纸上谈兵，所有方案都经过实战验证</p>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Zap style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                        <h4>技术前沿</h4>
                        <p className="text-muted" style={{ fontSize: '0.88em', marginTop: '8px' }}>紧跟 AI 技术最新进展，第一时间落地应用</p>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Handshake style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                        <h4>全程陪跑</h4>
                        <p className="text-muted" style={{ fontSize: '0.88em', marginTop: '8px' }}>从方案到落地，手把手教你用起来</p>
                      </div>
                    </div>
                  </section>

                  {/* 服务保障 */}
                  <section className="section-sm">
                    <h2>服务保障</h2>
                    <div className="grid-3">
                      <div className="card" style={{ textAlign: 'center' }}>
                        <CheckCircle style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                        <h4>效果承诺</h4>
                        <p className="text-muted" style={{ fontSize: '0.88em', marginTop: '8px' }}>量化指标，看得见的 ROI</p>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Lock style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                        <h4>数据安全</h4>
                        <p className="text-muted" style={{ fontSize: '0.88em', marginTop: '8px' }}>数据主权归你，本地部署零泄露</p>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Phone style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                        <h4>持续支持</h4>
                        <p className="text-muted" style={{ fontSize: '0.88em', marginTop: '8px' }}>7×12 技术支持，有问题随时找</p>
                      </div>
                    </div>
                  </section>

                  {/* 成功案例 */}
                  <section className="section-sm">
                    <h2>成功案例</h2>
                    <div style={{ textAlign: 'center' }}>
                      <img src="/images/案列展示.png" alt="成功案例" style={{ width: '100%', maxWidth: '900px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-card)' }} />
                    </div>
                  </section>
                </div>
              )}

              {activeSection === 'contact' && (
                <div className="sidebar-content active">
                  <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <Phone style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                    <h2>联系我们</h2>
                    <p className="text-muted" style={{ fontSize: '1.05em' }}>聊聊你的需求，看看 AI 能为你做什么</p>
                  </div>

                  <div className="grid-2">
                    <div className="card">
                      <h3 style={{ color: 'var(--accent)', marginBottom: '16px' }}>商务合作</h3>
                      <div style={{ marginBottom: '12px' }}>
                        <strong style={{ color: 'var(--text-primary)' }}>微信：</strong>
                        <code style={{ marginLeft: '8px' }}>DX-com7</code>
                      </div>
                      <div style={{ marginBottom: '12px' }}>
                        <strong style={{ color: 'var(--text-primary)' }}>服务范围：</strong>全国
                      </div>
                      <div style={{ marginBottom: '12px' }}>
                        <strong style={{ color: 'var(--text-primary)' }}>响应时间：</strong>工作日 24 小时内
                      </div>
                      <div style={{ marginBottom: '12px' }}>
                        <strong style={{ color: 'var(--text-primary)' }}>合作方式：</strong>项目制 / 年度合作 / 陪跑式
                      </div>
                      <div style={{ borderTop: '1px solid var(--border-default)', paddingTop: '16px', marginTop: '16px' }}>
                        <strong style={{ color: 'var(--text-primary)' }}>适合你的方案：</strong>
                        <div style={{ marginTop: '12px' }}>
                          <div style={{ marginBottom: '8px' }}>
                            <span style={{ color: 'var(--accent)' }}>▸</span> 想试水 →
                            <strong style={{ color: 'var(--text-primary)' }}>单项目合作</strong>，先做一个场景验证效果
                          </div>
                          <div style={{ marginBottom: '8px' }}>
                            <span style={{ color: 'var(--accent)' }}>▸</span> 想系统化 →
                            <strong style={{ color: 'var(--text-primary)' }}>年度合作</strong>，全面 AI 化改造
                          </div>
                          <div>
                            <span style={{ color: 'var(--accent)' }}>▸</span> 想省钱 →
                            <strong style={{ color: 'var(--text-primary)' }}>陪跑式</strong>，我们教你，你来做
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="card" style={{ textAlign: 'center' }}>
                      <h3 style={{ color: 'var(--accent)', marginBottom: '16px' }}>微信扫码咨询</h3>
                      <div style={{
                        background: 'var(--bg-canvas)',
                        padding: '20px',
                        borderRadius: 'var(--radius-lg)',
                        display: 'inline-block',
                        marginBottom: '16px'
                      }}>
                        <img src="/images/微信二维码.jpg" alt="微信二维码" style={{ width: '200px', height: '200px', borderRadius: 'var(--radius-md)' }} />
                      </div>
                      <p className="text-muted" style={{ fontSize: '0.9em' }}>微信扫一扫，备注"AI咨询"</p>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="callout callout-accent text-center" style={{ marginTop: '48px' }}>
                    <Rocket style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                    <h3 style={{ marginBottom: '16px' }}>准备好了吗？</h3>
                    <p className="text-muted" style={{ lineHeight: '1.8', maxWidth: '500px', margin: '0 auto 24px' }}>
                      无论你是想 <strong style={{ color: 'var(--text-primary)' }}>试一试 AI</strong>，
                      还是想 <strong style={{ color: 'var(--text-primary)' }}>全面 AI 化改造企业</strong>，我们都能帮你。
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                      <button
                        onClick={() => navigator.clipboard.writeText('DX-com7')}
                        style={{
                          padding: '10px 24px',
                          borderRadius: 'var(--radius-pill)',
                          background: 'var(--accent)',
                          color: '#08090a',
                          fontSize: '0.95em',
                          fontWeight: '600',
                          border: 'none',
                          cursor: 'pointer'
                        }}
                      >
                        复制微信号
                      </button>
                      <a
                        href="/openclaw"
                        style={{
                          padding: '10px 24px',
                          borderRadius: 'var(--radius-pill)',
                          background: 'var(--surface-card)',
                          color: 'var(--text-primary)',
                          fontSize: '0.95em',
                          fontWeight: '600',
                          border: '1px solid var(--border-default)',
                          textDecoration: 'none',
                          display: 'inline-block'
                        }}
                      >
                        先了解 OpenClaw
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
