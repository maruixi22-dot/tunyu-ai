'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Zap,
  BookOpen,
  Store,
  Wrench,
  Plug,
  Globe,
  Unlock,
  Brain,
  MessageCircle,
  Monitor,
  FileText,
  Palette,
  BarChart3,
  Smartphone,
  Home,
  HardDrive,
  Cloud,
  Lightbulb,
  Search,
  Mail,
  Sun,
  Clock,
  Diamond,
  ClipboardList,
  NotebookPen,
  File,
  Bot,
  Camera,
  Apple,
  Rocket,
  Settings,
  AlertTriangle,
  Heart,
  Library,
  MessageCircleQuestion
} from 'lucide-react';

export default function OpenClawPage() {
  const [activeSection, setActiveSection] = useState('intro');
  const [tutorialOS, setTutorialOS] = useState('mac');
  const [installMode, setInstallMode] = useState('agent');

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="container">
          {/* Hero */}
          <section className="hero hero-glow" style={{ paddingBottom: '40px' }}>
            <div style={{ fontSize: '3em', marginBottom: '12px' }}>
              <Zap style={{ width: '1em', height: '1em', color: 'var(--accent)' }} />
            </div>
            <h1>OpenClaw</h1>
            <p className="subtitle" style={{ color: 'var(--accent)', fontWeight: '600', fontSize: '1.2em', marginBottom: '8px' }}>
              开源 AI 助手框架
            </p>
            <p className="text-muted" style={{ maxWidth: '640px', margin: '0 auto', lineHeight: '1.8' }}>
              13000+ 技能生态 · 8+ 国产模型支持 · 完全开源免费<br />
              让每个人都能拥有自己的 AI 助手
            </p>
          </section>

          {/* 侧边栏布局 */}
          <div className="sidebar-layout">
            {/* 侧边栏菜单 */}
            <aside className="sidebar">
              <div className="sidebar-menu">
                <div
                  className={`sidebar-item ${activeSection === 'intro' ? 'active' : ''}`}
                  onClick={() => setActiveSection('intro')}
                >
                  <BookOpen style={{ width: '18px', height: '18px' }} />
                  <span>什么是OpenClaw</span>
                </div>
                <div
                  className={`sidebar-item ${activeSection === 'tutorial' ? 'active' : ''}`}
                  onClick={() => setActiveSection('tutorial')}
                >
                  <BookOpen style={{ width: '18px', height: '18px' }} />
                  <span>使用教程</span>
                </div>
                <div
                  className={`sidebar-item ${activeSection === 'skills' ? 'active' : ''}`}
                  onClick={() => setActiveSection('skills')}
                >
                  <Store style={{ width: '18px', height: '18px' }} />
                  <span>技能市场</span>
                </div>
                <div
                  className={`sidebar-item ${activeSection === 'install' ? 'active' : ''}`}
                  onClick={() => setActiveSection('install')}
                >
                  <Wrench style={{ width: '18px', height: '18px' }} />
                  <span>安装技能</span>
                </div>
              </div>
            </aside>

            {/* 内容区域 */}
            <div className="sidebar-main">
              {/* 1. 什么是OpenClaw */}
              {activeSection === 'intro' && (
                <div className="sidebar-content active">
                  <section className="section-sm">
                    <h2>什么是 OpenClaw？</h2>
                    <p className="text-muted" style={{ marginBottom: '24px', lineHeight: '1.8' }}>
                      OpenClaw 是一个开源的 AI 助手框架，让你能够快速构建和部署智能 AI Agent。
                      通过插件化的技能系统，你可以轻松扩展 AI 的能力，让它帮你完成各种任务。
                    </p>
                    <div className="grid-3">
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Plug style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)', marginBottom: '16px' }} />
                        <div className="card-title">插件化架构</div>
                        <div className="card-desc">13000+ 技能插件，即插即用</div>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Globe style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)', marginBottom: '16px' }} />
                        <div className="card-title">多平台支持</div>
                        <div className="card-desc">Mac/Win/Linux 全平台</div>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Unlock style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)', marginBottom: '16px' }} />
                        <div className="card-title">完全开源</div>
                        <div className="card-desc">MIT 协议，自由使用</div>
                      </div>
                    </div>
                  </section>

                  <section className="section-sm">
                    <h2>核心特性</h2>
                    <div className="grid-2">
                      <div className="card">
                        <Brain style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <strong style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '8px', fontSize: '1.1em' }}>智能对话</strong>
                        <p className="card-desc">支持多种 AI 模型，包括 DeepSeek、Kimi、通义千问等国产模型，无需翻墙即可使用</p>
                      </div>
                      <div className="card">
                        <Plug style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <strong style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '8px', fontSize: '1.1em' }}>技能系统</strong>
                        <p className="card-desc">13000+ 技能插件，覆盖编程、办公、创作、自动化等各个领域</p>
                      </div>
                      <div className="card">
                        <MessageCircle style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <strong style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '8px', fontSize: '1.1em' }}>多平台接入</strong>
                        <p className="card-desc">支持 QQ、微信、Telegram、Discord 等多个平台</p>
                      </div>
                      <div className="card">
                        <Wrench style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <strong style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '8px', fontSize: '1.1em' }}>易于扩展</strong>
                        <p className="card-desc">开放的 API 和插件系统，轻松开发自定义技能，打造专属 AI 助手</p>
                      </div>
                    </div>
                  </section>

                  <section className="section-sm">
                    <h2>支持的 AI 模型</h2>
                    <div className="grid-3">
                      <div className="card">
                        <div className="card-title">DeepSeek</div>
                        <div className="card-desc">编程首选，性价比最高</div>
                      </div>
                      <div className="card">
                        <div className="card-title">Kimi K2.5</div>
                        <div className="card-desc">256K 超长上下文</div>
                      </div>
                      <div className="card">
                        <div className="card-title">通义千问 Qwen</div>
                        <div className="card-desc">免费额度最大</div>
                      </div>
                      <div className="card">
                        <div className="card-title">智谱 GLM</div>
                        <div className="card-desc">学术、中文 NLP</div>
                      </div>
                      <div className="card">
                        <div className="card-title">MiniMax</div>
                        <div className="card-desc">语音、多模态</div>
                      </div>
                      <div className="card">
                        <div className="card-title">豆包 Doubao</div>
                        <div className="card-desc">字节跳动，火山引擎</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '24px', padding: '16px', background: 'var(--accent-muted)', borderRadius: 'var(--radius-md)' }}>
                      <span style={{ color: 'var(--accent)' }}>
                        <Lightbulb style={{ width: '1em', height: '1em', display: 'inline', verticalAlign: 'middle' }} />
                        {' '}所有国产模型均支持国内免翻墙直接使用
                      </span>
                    </div>
                  </section>

                  <section className="section-sm">
                    <h2>丰富的技能生态</h2>
                    <div className="grid-4">
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Monitor style={{ width: '1.8em', height: '1.8em', color: 'var(--accent)', marginBottom: '8px' }} />
                        <div className="card-title" style={{ fontSize: '0.9em' }}>编程开发</div>
                        <div className="card-desc" style={{ fontSize: '0.8em' }}>55 个技能</div>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <FileText style={{ width: '1.8em', height: '1.8em', color: 'var(--accent)', marginBottom: '8px' }} />
                        <div className="card-title" style={{ fontSize: '0.9em' }}>办公效率</div>
                        <div className="card-desc" style={{ fontSize: '0.8em' }}>93 个技能</div>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Palette style={{ width: '1.8em', height: '1.8em', color: 'var(--accent)', marginBottom: '8px' }} />
                        <div className="card-title" style={{ fontSize: '0.9em' }}>创意设计</div>
                        <div className="card-desc" style={{ fontSize: '0.8em' }}>41 个技能</div>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Wrench style={{ width: '1.8em', height: '1.8em', color: 'var(--accent)', marginBottom: '8px' }} />
                        <div className="card-title" style={{ fontSize: '0.9em' }}>DevOps</div>
                        <div className="card-desc" style={{ fontSize: '0.8em' }}>144 个技能</div>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Brain style={{ width: '1.8em', height: '1.8em', color: 'var(--accent)', marginBottom: '8px' }} />
                        <div className="card-title" style={{ fontSize: '0.9em' }}>AI & LLMs</div>
                        <div className="card-desc" style={{ fontSize: '0.8em' }}>159 个技能</div>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <BarChart3 style={{ width: '1.8em', height: '1.8em', color: 'var(--accent)', marginBottom: '8px' }} />
                        <div className="card-title" style={{ fontSize: '0.9em' }}>数据分析</div>
                        <div className="card-desc" style={{ fontSize: '0.8em' }}>18 个技能</div>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Globe style={{ width: '1.8em', height: '1.8em', color: 'var(--accent)', marginBottom: '8px' }} />
                        <div className="card-title" style={{ fontSize: '0.9em' }}>浏览器</div>
                        <div className="card-desc" style={{ fontSize: '0.8em' }}>69 个技能</div>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Smartphone style={{ width: '1.8em', height: '1.8em', color: 'var(--accent)', marginBottom: '8px' }} />
                        <div className="card-title" style={{ fontSize: '0.9em' }}>社交媒体</div>
                        <div className="card-desc" style={{ fontSize: '0.8em' }}>31 个技能</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '24px' }}>
                      <a
                        onClick={() => setActiveSection('skills')}
                        style={{ color: 'var(--accent)', fontSize: '1.1em', fontWeight: '600', cursor: 'pointer', textDecoration: 'none' }}
                      >
                        浏览全部 13000+ 技能 →
                      </a>
                    </div>
                  </section>

                  <section className="section-sm">
                    <h2>三种部署方式对比</h2>
                    <p className="text-muted" style={{ marginBottom: '24px', lineHeight: '1.8' }}>
                      OpenClaw 提供三种部署方式，从数据主权、安全性、适配性和网络依赖四个维度对比，帮你找到最适合的部署方案。
                    </p>

                    {/* 对比表格 */}
                    <div className="table-wrap" style={{ margin: '20px 0' }}>
                      <table>
                        <thead>
                          <tr>
                            <th style={{ width: '20%' }}>维度</th>
                            <th style={{ width: '26%' }}>本地部署 (Local)</th>
                            <th style={{ width: '27%' }}>U盘/硬盘版 (Portable)</th>
                            <th style={{ width: '27%' }}>云端部署 (Cloud)</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.05em' }}>数据主权</td>
                            <td>
                              <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>绝对掌控</div>
                              <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>数据在自己硬盘里，代码和日志不出内网。</div>
                            </td>
                            <td>
                              <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>物理掌控</div>
                              <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>数据随身带，不联网时是物理隔离的"孤岛"。</div>
                            </td>
                            <td>
                              <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>受托掌控</div>
                              <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>数据存在别人的服务器，主权在服务商。</div>
                            </td>
                          </tr>
                          <tr>
                            <td style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.05em' }}>安全性级别</td>
                            <td style={{ textAlign: 'center' }}>
                              <span style={{ fontSize: '0.95em', color: 'var(--accent)', fontWeight: '600' }}>★★★★★</span>
                              <div className="text-muted" style={{ fontSize: '0.85em', marginTop: '4px' }}>（最高）</div>
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              <span style={{ fontSize: '0.95em', color: 'var(--accent)', fontWeight: '600' }}>★★★★</span>
                              <div className="text-muted" style={{ fontSize: '0.85em', marginTop: '4px' }}>（极高，但有物理丢失风险）</div>
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              <span style={{ fontSize: '0.95em', color: 'var(--accent)', fontWeight: '600' }}>★★</span>
                              <div className="text-muted" style={{ fontSize: '0.85em', marginTop: '4px' }}>（较低，存在泄露或被审查风险）</div>
                            </td>
                          </tr>
                          <tr>
                            <td style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.05em' }}>适配性</td>
                            <td>
                              <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>最适配高隐私、高频、深度开发场景。</div>
                            </td>
                            <td>
                              <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>最适配移动办公、环境隔离、演示场景。</div>
                            </td>
                            <td>
                              <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>最适配低算力设备、临时使用、多人协作场景。</div>
                            </td>
                          </tr>
                          <tr>
                            <td style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.05em' }}>网络依赖</td>
                            <td>
                              <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>零依赖</div>
                              <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>完全离线运行。</div>
                            </td>
                            <td>
                              <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>零依赖</div>
                              <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>只要宿主机有算力即可离线。</div>
                            </td>
                            <td>
                              <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>强依赖</div>
                              <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>没网就是一块砖。</div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="grid-3">
                      <div className="card">
                        <div className="text-center" style={{ marginBottom: '16px' }}>
                          <Home style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                          <div style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.3em', marginBottom: '8px' }}>本地部署</div>
                          <div className="text-muted" style={{ fontSize: '0.9em' }}>Local</div>
                        </div>
                        <div style={{ marginBottom: '16px' }}>
                          <div style={{ color: 'var(--text-primary)', fontWeight: 'bold', marginBottom: '8px' }}>核心特点</div>
                          <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>
                            安装在自己电脑上，性能最好，隐私最高，适合个人深度使用。
                          </div>
                        </div>
                        <div style={{ padding: '16px', background: 'var(--accent-muted)', borderRadius: 'var(--radius-md)' }}>
                          <div style={{ color: 'var(--accent)', fontWeight: 'bold', marginBottom: '8px' }}>最适合</div>
                          <div className="text-muted" style={{ fontSize: '0.9em' }}>开发者、内容创作者、对隐私要求高的用户</div>
                        </div>
                      </div>

                      <div className="card">
                        <div className="text-center" style={{ marginBottom: '16px' }}>
                          <HardDrive style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                          <div style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.3em', marginBottom: '8px' }}>U盘/硬盘版</div>
                          <div className="text-muted" style={{ fontSize: '0.9em' }}>Portable</div>
                        </div>
                        <div style={{ marginBottom: '16px' }}>
                          <div style={{ color: 'var(--text-primary)', fontWeight: 'bold', marginBottom: '8px' }}>核心特点</div>
                          <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>
                            插上就能用，带着走，数据完全物理隔离，环境独立。
                          </div>
                        </div>
                        <div style={{ padding: '16px', background: 'var(--accent-muted)', borderRadius: 'var(--radius-md)' }}>
                          <div style={{ color: 'var(--accent)', fontWeight: 'bold', marginBottom: '8px' }}>最适合</div>
                          <div className="text-muted" style={{ fontSize: '0.9em' }}>移动办公、环境隔离、演示、多设备使用</div>
                        </div>
                      </div>

                      <div className="card">
                        <div className="text-center" style={{ marginBottom: '16px' }}>
                          <Cloud style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                          <div style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.3em', marginBottom: '8px' }}>云端部署</div>
                          <div className="text-muted" style={{ fontSize: '0.9em' }}>Cloud</div>
                        </div>
                        <div style={{ marginBottom: '16px' }}>
                          <div style={{ color: 'var(--text-primary)', fontWeight: 'bold', marginBottom: '8px' }}>核心特点</div>
                          <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>
                            云服务器部署，随时随地访问，团队协作最佳。
                          </div>
                        </div>
                        <div style={{ padding: '16px', background: 'var(--accent-muted)', borderRadius: 'var(--radius-md)' }}>
                          <div style={{ color: 'var(--accent)', fontWeight: 'bold', marginBottom: '8px' }}>最适合</div>
                          <div className="text-muted" style={{ fontSize: '0.9em' }}>团队协作、远程访问、低算力设备</div>
                        </div>
                      </div>
                    </div>
                  </section>

                  <div className="callout callout-accent text-center" style={{ marginTop: '48px' }}>
                    <Unlock style={{ width: '1.8em', height: '1.8em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '12px' }} />
                    <span style={{ fontSize: '1.3em', fontWeight: 'bold', color: 'var(--accent)' }}>完全开源 · 永久免费</span>
                    <p className="text-muted" style={{ marginTop: '16px', lineHeight: '1.8' }}>
                      MIT 协议，自由使用、修改、分发，甚至用于商业项目
                    </p>
                    <div style={{ marginTop: '24px' }}>
                      <a
                        href="https://github.com/openclaw/openclaw"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          padding: '10px 24px',
                          borderRadius: 'var(--radius-pill)',
                          background: 'var(--accent)',
                          color: '#08090a',
                          fontSize: '0.95em',
                          fontWeight: '600',
                          textDecoration: 'none',
                          display: 'inline-block'
                        }}
                      >
                        GitHub 仓库
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. 使用教程 */}
              {activeSection === 'tutorial' && (
                <div className="sidebar-content active">
                  <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <BookOpen style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                    <h2>使用教程</h2>
                    <p className="text-muted" style={{ fontSize: '1.05em' }}>跟着步骤，5分钟上手 OpenClaw</p>
                  </div>

                  {/* 状态栏 */}
                  <div style={{
                    background: 'var(--bg-elevated)',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}>
                    <div style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: 'var(--text-faint)'
                    }}></div>
                    <span className="text-muted">OpenClaw 未运行</span>
                  </div>

                  {/* 快速开始 */}
                  <section className="section-sm">
                    <h2>快速开始</h2>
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
                            <div style={{ fontWeight: 'bold', fontSize: '1.1em', marginBottom: '4px' }}>安装 OpenClaw</div>
                            <div className="text-muted">终端运行 <code>npm install -g openclaw</code></div>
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
                            <div style={{ fontWeight: 'bold', fontSize: '1.1em', marginBottom: '4px' }}>配置 AI 模型</div>
                            <div className="text-muted">选择国产模型，填写 API Key 即可</div>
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
                            <div style={{ fontWeight: 'bold', fontSize: '1.1em', marginBottom: '4px' }}>安装技能插件</div>
                            <div className="text-muted">从技能市场一键安装</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* OS切换教程 */}
                  <section className="section-sm">
                    <div style={{
                      display: 'flex',
                      gap: '8px',
                      marginBottom: '16px',
                      borderBottom: '1px solid var(--border-default)'
                    }}>
                      <button
                        onClick={() => setTutorialOS('mac')}
                        style={{
                          padding: '12px 20px',
                          background: tutorialOS === 'mac' ? 'var(--surface-card)' : 'transparent',
                          border: 'none',
                          borderBottom: tutorialOS === 'mac' ? '2px solid var(--accent)' : '2px solid transparent',
                          color: tutorialOS === 'mac' ? 'var(--text-primary)' : 'var(--text-muted)',
                          cursor: 'pointer',
                          fontSize: '0.95em',
                          fontWeight: '500',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        <Apple style={{ width: '16px', height: '16px' }} />
                        Mac
                      </button>
                      <button
                        onClick={() => setTutorialOS('win')}
                        style={{
                          padding: '12px 20px',
                          background: tutorialOS === 'win' ? 'var(--surface-card)' : 'transparent',
                          border: 'none',
                          borderBottom: tutorialOS === 'win' ? '2px solid var(--accent)' : '2px solid transparent',
                          color: tutorialOS === 'win' ? 'var(--text-primary)' : 'var(--text-muted)',
                          cursor: 'pointer',
                          fontSize: '0.95em',
                          fontWeight: '500',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        <Monitor style={{ width: '16px', height: '16px' }} />
                        Windows
                      </button>
                    </div>

                    {tutorialOS === 'mac' && (
                      <div>
                        <div className="card" style={{ marginBottom: '16px' }}>
                          <h3 style={{ color: 'var(--accent)', marginBottom: '12px' }}>
                            <Rocket style={{ width: '1em', height: '1em', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                            快速启动
                          </h3>
                          <div className="card" style={{ padding: '14px', marginBottom: '12px', background: 'var(--bg-elevated)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                              <div style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                background: 'var(--accent)',
                                color: '#08090a',
                                fontWeight: 'bold',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.9em'
                              }}>1</div>
                              <div className="text-muted">双击 <code>Mac-Start.command</code></div>
                            </div>
                          </div>
                          <div className="card" style={{ padding: '14px', marginBottom: '12px', background: 'var(--bg-elevated)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                              <div style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                background: 'var(--accent)',
                                color: '#08090a',
                                fontWeight: 'bold',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.9em'
                              }}>2</div>
                              <div className="text-muted">首次运行自动打开配置页面，选模型、填 API Key 即可</div>
                            </div>
                          </div>
                          <p className="text-muted" style={{ fontSize: '0.88em', marginTop: '12px' }}>
                            <AlertTriangle style={{ width: '0.9em', height: '0.9em', display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
                            首次提示"无法验证开发者"：右键点击 → 打开
                          </p>
                        </div>

                        <div className="card">
                          <h3 style={{ color: 'var(--accent)', marginBottom: '12px' }}>
                            <Settings style={{ width: '1em', height: '1em', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                            全部功能菜单
                          </h3>
                          <p className="text-muted" style={{ marginBottom: '12px' }}>双击 <code>Mac-Menu.command</code>：</p>
                          <div className="grid-2">
                            <div className="card" style={{ padding: '14px', background: 'var(--bg-elevated)' }}>
                              <h4 style={{ fontSize: '0.9em' }}>中文配置页面</h4>
                              <p className="text-muted" style={{ fontSize: '0.85em' }}>选模型、填 Key</p>
                            </div>
                            <div className="card" style={{ padding: '14px', background: 'var(--bg-elevated)' }}>
                              <h4 style={{ fontSize: '0.9em' }}>QQ Bot 接入</h4>
                              <p className="text-muted" style={{ fontSize: '0.85em' }}>已预装</p>
                            </div>
                            <div className="card" style={{ padding: '14px', background: 'var(--bg-elevated)' }}>
                              <h4 style={{ fontSize: '0.9em' }}>诊断修复</h4>
                              <p className="text-muted" style={{ fontSize: '0.85em' }}>openclaw doctor</p>
                            </div>
                            <div className="card" style={{ padding: '14px', background: 'var(--bg-elevated)' }}>
                              <h4 style={{ fontSize: '0.9em' }}>备份恢复</h4>
                              <p className="text-muted" style={{ fontSize: '0.85em' }}>一键备份</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {tutorialOS === 'win' && (
                      <div>
                        <div className="card" style={{ marginBottom: '16px' }}>
                          <h3 style={{ color: 'var(--accent)', marginBottom: '12px' }}>
                            <Rocket style={{ width: '1em', height: '1em', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                            快速启动
                          </h3>
                          <div className="card" style={{ padding: '14px', marginBottom: '12px', background: 'var(--bg-elevated)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                              <div style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                background: 'var(--accent)',
                                color: '#08090a',
                                fontWeight: 'bold',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.9em'
                              }}>1</div>
                              <div className="text-muted">双击 <code>Windows-Start.bat</code></div>
                            </div>
                          </div>
                          <div className="card" style={{ padding: '14px', marginBottom: '12px', background: 'var(--bg-elevated)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                              <div style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                background: 'var(--accent)',
                                color: '#08090a',
                                fontWeight: 'bold',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.9em'
                              }}>2</div>
                              <div className="text-muted">首次运行自动打开配置页面，选模型、填 API Key 即可</div>
                            </div>
                          </div>
                          <p className="text-muted" style={{ fontSize: '0.88em', marginTop: '12px' }}>
                            <AlertTriangle style={{ width: '0.9em', height: '0.9em', display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
                            安全警告：点击"更多信息" → "仍要运行"
                          </p>
                        </div>

                        <div className="card">
                          <h3 style={{ color: 'var(--accent)', marginBottom: '12px' }}>
                            <Settings style={{ width: '1em', height: '1em', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                            全部功能菜单
                          </h3>
                          <p className="text-muted" style={{ marginBottom: '12px' }}>双击 <code>Windows-Menu.bat</code>：</p>
                          <div className="grid-2">
                            <div className="card" style={{ padding: '14px', background: 'var(--bg-elevated)' }}>
                              <h4 style={{ fontSize: '0.9em' }}>配置向导</h4>
                              <p className="text-muted" style={{ fontSize: '0.85em' }}>选模型、填 Key</p>
                            </div>
                            <div className="card" style={{ padding: '14px', background: 'var(--bg-elevated)' }}>
                              <h4 style={{ fontSize: '0.9em' }}>QQ Bot 接入</h4>
                              <p className="text-muted" style={{ fontSize: '0.85em' }}>3条命令搞定</p>
                            </div>
                            <div className="card" style={{ padding: '14px', background: 'var(--bg-elevated)' }}>
                              <h4 style={{ fontSize: '0.9em' }}>诊断修复</h4>
                              <p className="text-muted" style={{ fontSize: '0.85em' }}>openclaw doctor</p>
                            </div>
                            <div className="card" style={{ padding: '14px', background: 'var(--bg-elevated)' }}>
                              <h4 style={{ fontSize: '0.9em' }}>镜像配置</h4>
                              <p className="text-muted" style={{ fontSize: '0.85em' }}>npm 淘宝镜像</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </section>
                </div>
              )}

              {/* 3. 技能市场 */}
              {activeSection === 'skills' && (
                <div className="sidebar-content active">
                  <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <Store style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                    <h2>技能市场</h2>
                    <p className="text-muted" style={{ fontSize: '1.05em' }}>13000+ 技能，覆盖全场景</p>
                  </div>

                  {/* 必装TOP5 */}
                  <div style={{ marginBottom: '32px' }}>
                    <h2 style={{ marginBottom: '16px' }}>必装技能 TOP 5</h2>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-pill)',
                      background: 'var(--accent)',
                      color: '#08090a',
                      fontSize: '0.75em',
                      fontWeight: '600'
                    }}>官方推荐</span>
                  </div>
                  <div className="grid-3" style={{ marginBottom: '48px' }}>
                    <div className="card" style={{ cursor: 'pointer' }}>
                      <div style={{
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-pill)',
                        background: 'var(--accent)',
                        color: '#08090a',
                        fontSize: '0.75em',
                        fontWeight: '600',
                        display: 'inline-block',
                        marginBottom: '12px'
                      }}>必装</div>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                        <div style={{
                          width: '1.2em',
                          height: '1.2em',
                          color: 'var(--accent)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 'bold',
                          fontSize: '1.2em'
                        }}>GH</div>
                        <div>
                          <div className="card-title">GitHub</div>
                          <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>@openclaw</div>
                        </div>
                      </div>
                      <div className="card-desc">管理 Issue、PR、搜索仓库。开发者最强助手。</div>
                      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>48,000+ 安装</span>
                        <span className="tag">开发</span>
                      </div>
                    </div>

                    <div className="card" style={{ cursor: 'pointer' }}>
                      <div style={{
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-pill)',
                        background: 'var(--accent)',
                        color: '#08090a',
                        fontSize: '0.75em',
                        fontWeight: '600',
                        display: 'inline-block',
                        marginBottom: '12px'
                      }}>必装</div>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                        <Search style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)' }} />
                        <div>
                          <div className="card-title">Tavily Search</div>
                          <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>@tavily</div>
                        </div>
                      </div>
                      <div className="card-desc">AI 驱动的网络搜索引擎，实时搜索互联网。</div>
                      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>52,000+ 安装</span>
                        <span className="tag">搜索</span>
                      </div>
                    </div>

                    <div className="card" style={{ cursor: 'pointer' }}>
                      <div style={{
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-pill)',
                        background: 'var(--accent)',
                        color: '#08090a',
                        fontSize: '0.75em',
                        fontWeight: '600',
                        display: 'inline-block',
                        marginBottom: '12px'
                      }}>必装</div>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                        <FileText style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)' }} />
                        <div>
                          <div className="card-title">Summarize</div>
                          <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>@openclaw</div>
                        </div>
                      </div>
                      <div className="card-desc">总结网页、文章、PDF、视频。一键提取关键信息。</div>
                      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>36,000+ 安装</span>
                        <span className="tag">效率</span>
                      </div>
                    </div>

                    <div className="card" style={{ cursor: 'pointer' }}>
                      <div style={{
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-pill)',
                        background: 'var(--accent)',
                        color: '#08090a',
                        fontSize: '0.75em',
                        fontWeight: '600',
                        display: 'inline-block',
                        marginBottom: '12px'
                      }}>必装</div>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                        <Mail style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)' }} />
                        <div>
                          <div className="card-title">Himalaya</div>
                          <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>@sostrovsky</div>
                        </div>
                      </div>
                      <div className="card-desc">收发邮件、搜索邮件。支持 Gmail/Outlook/QQ 邮箱。</div>
                      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>21,000+ 安装</span>
                        <span className="tag">邮件</span>
                      </div>
                    </div>

                    <div className="card" style={{ cursor: 'pointer' }}>
                      <div style={{
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-pill)',
                        background: 'var(--accent)',
                        color: '#08090a',
                        fontSize: '0.75em',
                        fontWeight: '600',
                        display: 'inline-block',
                        marginBottom: '12px'
                      }}>必装</div>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                        <Globe style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)' }} />
                        <div>
                          <div className="card-title">Browser Relay</div>
                          <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>@nicosql</div>
                        </div>
                      </div>
                      <div className="card-desc">AI 控制浏览器，自动填表、截图、抓取网页数据。</div>
                      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>29,000+ 安装</span>
                        <span className="tag">自动化</span>
                      </div>
                    </div>
                  </div>

                  {/* 效率工具 */}
                  <div style={{ marginBottom: '32px' }}>
                    <h2 style={{ marginBottom: '16px' }}>效率工具</h2>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-pill)',
                      background: 'var(--surface-card)',
                      border: '1px solid var(--border-default)',
                      color: 'var(--text-muted)',
                      fontSize: '0.75em',
                      fontWeight: '600'
                    }}>日常必备</span>
                  </div>
                  <div className="grid-3" style={{ marginBottom: '48px' }}>
                    <div className="card" style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                        <Diamond style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)' }} />
                        <div>
                          <div className="card-title">Obsidian</div>
                          <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>@openclaw</div>
                        </div>
                      </div>
                      <div className="card-desc">在知识库中创建、搜索、管理笔记。</div>
                      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>22,000+ 安装</span>
                        <span className="tag">知识管理</span>
                      </div>
                    </div>

                    <div className="card" style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                        <ClipboardList style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)' }} />
                        <div>
                          <div className="card-title">Notion</div>
                          <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>@openclaw</div>
                        </div>
                      </div>
                      <div className="card-desc">创建页面、管理数据库、搜索工作区内容。</div>
                      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>19,000+ 安装</span>
                        <span className="tag">效率</span>
                      </div>
                    </div>

                    <div className="card" style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                        <NotebookPen style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)' }} />
                        <div>
                          <div className="card-title">Apple Notes</div>
                          <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>@openclaw</div>
                        </div>
                      </div>
                      <div className="card-desc">读写 Apple 备忘录，快速记录想法。</div>
                      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>15,000+ 安装</span>
                        <span className="tag">笔记</span>
                      </div>
                    </div>

                    <div className="card" style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                        <File style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)' }} />
                        <div>
                          <div className="card-title">Nano PDF</div>
                          <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>@nicosql</div>
                        </div>
                      </div>
                      <div className="card-desc">编辑 PDF：合并、拆分、加水印、提取文本。</div>
                      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>14,000+ 安装</span>
                        <span className="tag">办公</span>
                      </div>
                    </div>

                    <div className="card" style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                        <Sun style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)' }} />
                        <div>
                          <div className="card-title">Weather</div>
                          <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>@openclaw</div>
                        </div>
                      </div>
                      <div className="card-desc">查询全球天气预报，支持多日预报。</div>
                      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>18,000+ 安装</span>
                        <span className="tag">生活</span>
                      </div>
                    </div>

                    <div className="card" style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                        <Clock style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)' }} />
                        <div>
                          <div className="card-title">Apple Reminders</div>
                          <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>@openclaw</div>
                        </div>
                      </div>
                      <div className="card-desc">创建和管理提醒事项。</div>
                      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>12,000+ 安装</span>
                        <span className="tag">效率</span>
                      </div>
                    </div>
                  </div>

                  {/* 编程开发 */}
                  <div style={{ marginBottom: '32px' }}>
                    <h2 style={{ marginBottom: '16px' }}>编程开发</h2>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-pill)',
                      background: 'var(--surface-card)',
                      border: '1px solid var(--border-default)',
                      color: 'var(--text-muted)',
                      fontSize: '0.75em',
                      fontWeight: '600'
                    }}>开发者最爱</span>
                  </div>
                  <div className="grid-3" style={{ marginBottom: '48px' }}>
                    <div className="card" style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                        <Bot style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)' }} />
                        <div>
                          <div className="card-title">Coding Agent</div>
                          <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>@openclaw</div>
                        </div>
                      </div>
                      <div className="card-desc">委派编程任务，重构代码、写测试、修 bug。</div>
                      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>31,000+ 安装</span>
                        <span className="tag">编程</span>
                      </div>
                    </div>

                    <div className="card" style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                        <Palette style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)' }} />
                        <div>
                          <div className="card-title">OpenAI Image Gen</div>
                          <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>@openclaw</div>
                        </div>
                      </div>
                      <div className="card-desc">DALL-E AI 绘图，自然语言生成高质量图片。</div>
                      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>26,000+ 安装</span>
                        <span className="tag">创作</span>
                      </div>
                    </div>

                    <div className="card" style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                        <Camera style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)' }} />
                        <div>
                          <div className="card-title">Peekaboo</div>
                          <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>@nicosql</div>
                        </div>
                      </div>
                      <div className="card-desc">屏幕截图 + OCR，AI 能"看见"你的屏幕。</div>
                      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>17,000+ 安装</span>
                        <span className="tag">多模态</span>
                      </div>
                    </div>
                  </div>

                  {/* 下载排行榜 */}
                  <div style={{ marginBottom: '32px' }}>
                    <h2 style={{ marginBottom: '16px' }}>下载排行榜</h2>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-pill)',
                      background: 'var(--surface-card)',
                      border: '1px solid var(--border-default)',
                      color: 'var(--text-muted)',
                      fontSize: '0.75em',
                      fontWeight: '600'
                    }}>TOP 10</span>
                  </div>
                  <div style={{ overflowX: 'auto', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-default)', marginBottom: '48px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ background: 'var(--bg-elevated)' }}>
                          <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-primary)', fontWeight: '600' }}>#</th>
                          <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-primary)', fontWeight: '600' }}>技能</th>
                          <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-primary)', fontWeight: '600' }}>分类</th>
                          <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-primary)', fontWeight: '600' }}>下载量</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>1</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>Tavily Search</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}><span className="tag">搜索</span></td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent)', fontWeight: '500' }}>52,000+</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>2</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>GitHub</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}><span className="tag">开发</span></td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent)', fontWeight: '500' }}>48,000+</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>3</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>Capability Evolver</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}><span className="tag">AI</span></td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent)', fontWeight: '500' }}>35,581</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>4</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>Coding Agent</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}><span className="tag">编程</span></td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent)', fontWeight: '500' }}>31,000+</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>5</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>Browser Relay</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}><span className="tag">自动化</span></td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent)', fontWeight: '500' }}>29,000+</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>6</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>OpenAI Image Gen</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}><span className="tag">创作</span></td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent)', fontWeight: '500' }}>26,000+</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>7</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>Obsidian</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}><span className="tag">笔记</span></td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent)', fontWeight: '500' }}>22,000+</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>8</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>Himalaya</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}><span className="tag">邮件</span></td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent)', fontWeight: '500' }}>21,000+</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>9</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>Notion</td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}><span className="tag">效率</span></td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent)', fontWeight: '500' }}>19,000+</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '16px' }}>10</td>
                          <td style={{ padding: '16px' }}>Weather</td>
                          <td style={{ padding: '16px' }}><span className="tag">生活</span></td>
                          <td style={{ padding: '16px', color: 'var(--accent)', fontWeight: '500' }}>18,000+</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* 更多资料 */}
                  <div style={{ marginBottom: '32px' }}>
                    <h2>更多资料</h2>
                  </div>
                  <div className="grid-3">
                    <div className="card" style={{ textAlign: 'center', cursor: 'pointer' }} onClick={() => window.open('https://datawhalechina.github.io/hello-claw/', '_blank')}>
                      <BookOpen style={{ width: '1em', height: '1em', display: 'inline', verticalAlign: 'middle', marginBottom: '8px' }} />
                      <h4>Hello Claw</h4>
                      <p className="text-muted" style={{ fontSize: '0.88em' }}>Datawhale 教程</p>
                    </div>
                    <div className="card" style={{ textAlign: 'center', cursor: 'pointer' }} onClick={() => window.open('https://github.com/yeuxuan/openclaw-docs', '_blank')}>
                      <Library style={{ width: '1em', height: '1em', display: 'inline', verticalAlign: 'middle', marginBottom: '8px' }} />
                      <h4>中文文档</h4>
                      <p className="text-muted" style={{ fontSize: '0.88em' }}>276 篇深度文档</p>
                    </div>
                    <div className="card" style={{ textAlign: 'center' }}>
                      <MessageCircleQuestion style={{ width: '1em', height: '1em', display: 'inline', verticalAlign: 'middle', marginBottom: '8px' }} />
                      <h4>联系我们</h4>
                      <p className="text-muted" style={{ fontSize: '0.88em' }}>微信: DX-com7</p>
                    </div>
                  </div>

                  <div style={{ textAlign: 'center', marginTop: '32px', borderTop: '1px solid var(--border-default)', paddingTop: '20px' }}>
                    <span className="text-muted">
                      Made with <Heart style={{ width: '0.8em', height: '0.8em', display: 'inline', verticalAlign: 'middle', color: 'var(--accent)' }} /> ·
                      <a href="https://github.com/openclaw/openclaw" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'none', marginLeft: '4px' }}>OpenClaw 官方</a>
                    </span>
                  </div>
                </div>
              )}

              {/* 4. 安装技能 */}
              {activeSection === 'install' && (
                <div className="sidebar-content active">
                  <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <Wrench style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                    <h2>安装技能</h2>
                    <p className="text-muted" style={{ fontSize: '1.05em' }}>两种方式安装技能插件</p>
                  </div>

                  <section className="section-sm">
                    <div style={{
                      display: 'flex',
                      gap: '8px',
                      marginBottom: '16px',
                      borderBottom: '1px solid var(--border-default)'
                    }}>
                      <button
                        onClick={() => setInstallMode('agent')}
                        style={{
                          padding: '12px 20px',
                          background: installMode === 'agent' ? 'var(--surface-card)' : 'transparent',
                          border: 'none',
                          borderBottom: installMode === 'agent' ? '2px solid var(--accent)' : '2px solid transparent',
                          color: installMode === 'agent' ? 'var(--text-primary)' : 'var(--text-muted)',
                          cursor: 'pointer',
                          fontSize: '0.95em',
                          fontWeight: '500'
                        }}
                      >
                        我是 Agent
                      </button>
                      <button
                        onClick={() => setInstallMode('human')}
                        style={{
                          padding: '12px 20px',
                          background: installMode === 'human' ? 'var(--surface-card)' : 'transparent',
                          border: 'none',
                          borderBottom: installMode === 'human' ? '2px solid var(--accent)' : '2px solid transparent',
                          color: installMode === 'human' ? 'var(--text-primary)' : 'var(--text-muted)',
                          cursor: 'pointer',
                          fontSize: '0.95em',
                          fontWeight: '500'
                        }}
                      >
                        我是 Human
                      </button>
                    </div>

                    {installMode === 'agent' && (
                      <div className="card">
                        <h3 style={{ marginBottom: '16px' }}>将此提示发送给你的 <span style={{ color: 'var(--accent)' }}>Agent</span></h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--bg-elevated)', padding: '12px 16px', borderRadius: 'var(--radius-md)', marginBottom: '12px' }}>
                          <code style={{ flex: 1, background: 'none', padding: 0, color: 'var(--accent)' }}>帮我安装 [技能名称] 这个 skill</code>
                          <button
                            onClick={() => navigator.clipboard.writeText('帮我安装 [技能名称] 这个 skill')}
                            style={{
                              padding: '6px 14px',
                              borderRadius: 'var(--radius-sm)',
                              background: 'var(--accent)',
                              color: '#08090a',
                              fontSize: '0.82em',
                              fontWeight: '600',
                              border: 'none',
                              cursor: 'pointer'
                            }}
                          >
                            复制
                          </button>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--bg-elevated)', padding: '12px 16px', borderRadius: 'var(--radius-md)' }}>
                          <code style={{ flex: 1, background: 'none', padding: 0, color: 'var(--accent)' }}>搜索关于 [功能描述] 的 skill 并安装最合适的</code>
                          <button
                            onClick={() => navigator.clipboard.writeText('搜索关于 [功能描述] 的 skill 并安装最合适的')}
                            style={{
                              padding: '6px 14px',
                              borderRadius: 'var(--radius-sm)',
                              background: 'var(--accent)',
                              color: '#08090a',
                              fontSize: '0.82em',
                              fontWeight: '600',
                              border: 'none',
                              cursor: 'pointer'
                            }}
                          >
                            复制
                          </button>
                        </div>
                      </div>
                    )}

                    {installMode === 'human' && (
                      <div className="card">
                        <h3 style={{ marginBottom: '16px' }}>终端命令安装</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--bg-elevated)', padding: '12px 16px', borderRadius: 'var(--radius-md)', marginBottom: '12px' }}>
                          <code style={{ flex: 1, background: 'none', padding: 0, color: 'var(--accent)' }}>openclaw skills search 关键词</code>
                          <button
                            onClick={() => navigator.clipboard.writeText('openclaw skills search 关键词')}
                            style={{
                              padding: '6px 14px',
                              borderRadius: 'var(--radius-sm)',
                              background: 'var(--accent)',
                              color: '#08090a',
                              fontSize: '0.82em',
                              fontWeight: '600',
                              border: 'none',
                              cursor: 'pointer'
                            }}
                          >
                            复制
                          </button>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--bg-elevated)', padding: '12px 16px', borderRadius: 'var(--radius-md)' }}>
                          <code style={{ flex: 1, background: 'none', padding: 0, color: 'var(--accent)' }}>openclaw skills install @作者/技能名</code>
                          <button
                            onClick={() => navigator.clipboard.writeText('openclaw skills install @作者/技能名')}
                            style={{
                              padding: '6px 14px',
                              borderRadius: 'var(--radius-sm)',
                              background: 'var(--accent)',
                              color: '#08090a',
                              fontSize: '0.82em',
                              fontWeight: '600',
                              border: 'none',
                              cursor: 'pointer'
                            }}
                          >
                            复制
                          </button>
                        </div>
                      </div>
                    )}
                  </section>

                  <section className="section-sm">
                    <h2>常见问题</h2>
                    <div className="card" style={{ marginBottom: '16px' }}>
                      <h4 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Q: 如何查看已安装的技能？</h4>
                      <p className="text-muted">A: 运行命令 <code>openclaw skills list</code> 查看所有已安装的技能。</p>
                    </div>
                    <div className="card" style={{ marginBottom: '16px' }}>
                      <h4 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Q: 如何卸载技能？</h4>
                      <p className="text-muted">A: 运行命令 <code>openclaw skills uninstall @作者/技能名</code> 卸载指定技能。</p>
                    </div>
                    <div className="card">
                      <h4 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Q: 技能安装失败怎么办？</h4>
                      <p className="text-muted">A: 检查网络连接，尝试配置 npm 淘宝镜像，或运行 <code>openclaw doctor</code> 诊断问题。</p>
                    </div>
                  </section>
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
