'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Rocket,
  BookOpen,
  Settings,
  HardDrive,
  Globe,
  Cpu,
  Shield,
  Download,
  RefreshCw,
  HelpCircle,
  Usb,
  Zap,
  CheckCircle,
  AlertTriangle,
  Copy,
  FolderTree,
  Server,
  Database,
  FileCode,
  MessageCircleQuestion,
} from 'lucide-react';

export default function HermesPage() {
  const [activeSection, setActiveSection] = useState('intro');
  const [activeOS, setActiveOS] = useState('mac');

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="container">
          {/* Hero */}
          <section className="hero hero-glow" style={{ paddingBottom: '40px' }}>
            <div style={{ fontSize: '3em', marginBottom: '12px' }}>
              <Usb style={{ width: '1em', height: '1em', color: 'var(--accent)' }} />
            </div>
            <h1>Hermes Portable</h1>
            <p className="subtitle" style={{ color: 'var(--accent)', fontWeight: '600', fontSize: '1.2em', marginBottom: '8px' }}>
              插上 U 盘，打开即用的 AI Agent
            </p>
            <p className="text-muted" style={{ maxWidth: '640px', margin: '0 auto', lineHeight: '1.8' }}>
              零安装 · 跨平台 · 随身携带<br />
              基于 hermes-agent v0.9.0，数据完全物理隔离
            </p>
            <div style={{ marginTop: '24px', display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <span style={{
                padding: '6px 16px',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--accent-muted)',
                color: 'var(--accent)',
                fontSize: '0.85em',
                fontWeight: '600'
              }}>v0.9.0</span>
              <span style={{
                padding: '6px 16px',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--accent-muted)',
                color: 'var(--accent)',
                fontSize: '0.85em',
                fontWeight: '600'
              }}>零安装</span>
              <span style={{
                padding: '6px 16px',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--accent-muted)',
                color: 'var(--accent)',
                fontSize: '0.85em',
                fontWeight: '600'
              }}>跨平台</span>
            </div>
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
                  <Rocket style={{ width: '18px', height: '18px' }} />
                  <span>什么是Hermes</span>
                </div>
                <div
                  className={`sidebar-item ${activeSection === 'quickstart' ? 'active' : ''}`}
                  onClick={() => setActiveSection('quickstart')}
                >
                  <Zap style={{ width: '18px', height: '18px' }} />
                  <span>快速开始</span>
                </div>
                <div
                  className={`sidebar-item ${activeSection === 'providers' ? 'active' : ''}`}
                  onClick={() => setActiveSection('providers')}
                >
                  <Globe style={{ width: '18px', height: '18px' }} />
                  <span>AI提供商</span>
                </div>
                <div
                  className={`sidebar-item ${activeSection === 'config' ? 'active' : ''}`}
                  onClick={() => setActiveSection('config')}
                >
                  <Settings style={{ width: '18px', height: '18px' }} />
                  <span>配置面板</span>
                </div>
                <div
                  className={`sidebar-item ${activeSection === 'structure' ? 'active' : ''}`}
                  onClick={() => setActiveSection('structure')}
                >
                  <FolderTree style={{ width: '18px', height: '18px' }} />
                  <span>目录结构</span>
                </div>
                <div
                  className={`sidebar-item ${activeSection === 'faq' ? 'active' : ''}`}
                  onClick={() => setActiveSection('faq')}
                >
                  <HelpCircle style={{ width: '18px', height: '18px' }} />
                  <span>常见问题</span>
                </div>
              </div>
            </aside>

            {/* 内容区域 */}
            <div className="sidebar-main">
              {/* 1. 什么是Hermes */}
              {activeSection === 'intro' && (
                <div className="sidebar-content active">
                  <section className="section-sm">
                    <h2>什么是 Hermes Portable？</h2>
                    <p className="text-muted" style={{ marginBottom: '24px', lineHeight: '1.8' }}>
                      Hermes Portable 是一个<strong style={{ color: 'var(--accent)' }}>插上U盘就能用</strong>的 AI Agent，
                      基于 Nous Research 开源的 hermes-agent 构建。所有程序、依赖、数据都打包在 U 盘里，
                      插到任意电脑即可运行，拔掉后不留任何痕迹。
                    </p>

                    <div className="grid-3" style={{ marginBottom: '32px' }}>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Usb style={{ width: '1.5em', height: '1.5em', color: 'var(--accent)', marginBottom: '16px' }} />
                        <div className="card-title">即插即用</div>
                        <div className="card-desc">双击启动器，无需安装任何依赖</div>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Shield style={{ width: '1.5em', height: '1.5em', color: 'var(--accent)', marginBottom: '16px' }} />
                        <div className="card-title">物理隔离</div>
                        <div className="card-desc">数据存在U盘，拔掉后宿主机无痕迹</div>
                      </div>
                      <div className="card" style={{ textAlign: 'center' }}>
                        <Globe style={{ width: '1.5em', height: '1.5em', color: 'var(--accent)', marginBottom: '16px' }} />
                        <div className="card-title">跨平台</div>
                        <div className="card-desc">Mac/Windows/Linux 全平台支持</div>
                      </div>
                    </div>
                  </section>

                  <section className="section-sm">
                    <h2>核心特性</h2>
                    <div className="grid-2">
                      <div className="card">
                        <Cpu style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <strong style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '8px', fontSize: '1.1em' }}>独立运行时</strong>
                        <p className="card-desc">内置 Python 3.12 + 虚拟环境，不依赖系统环境</p>
                      </div>
                      <div className="card">
                        <Server style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <strong style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '8px', fontSize: '1.1em' }}>Web配置面板</strong>
                        <p className="card-desc">可视化配置界面，选模型、填Key、测试连接</p>
                      </div>
                      <div className="card">
                        <Database style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <strong style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '8px', fontSize: '1.1em' }}>本地数据存储</strong>
                        <p className="card-desc">SQLite + YAML，无需数据库，数据完全自主</p>
                      </div>
                      <div className="card">
                        <RefreshCw style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <strong style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '8px', fontSize: '1.1em' }}>自动更新</strong>
                        <p className="card-desc">一键检查更新，始终保持最新版本</p>
                      </div>
                    </div>
                  </section>

                  <section className="section-sm">
                    <h2>技术栈</h2>
                    <div style={{ background: 'var(--bg-elevated)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-default)', overflow: 'hidden' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <tbody>
                          <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                            <td style={{ padding: '16px', color: 'var(--text-muted)', width: '30%' }}>AI 引擎</td>
                            <td style={{ padding: '16px', fontWeight: '500' }}>hermes-agent v0.9.0 <span className="text-muted" style={{ fontSize: '0.85em' }}>(Nous Research)</span></td>
                          </tr>
                          <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                            <td style={{ padding: '16px', color: 'var(--text-muted)' }}>Python</td>
                            <td style={{ padding: '16px', fontWeight: '500' }}>CPython 3.12 独立运行时</td>
                          </tr>
                          <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                            <td style={{ padding: '16px', color: 'var(--text-muted)' }}>包管理</td>
                            <td style={{ padding: '16px', fontWeight: '500' }}>uv 快速安装器</td>
                          </tr>
                          <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                            <td style={{ padding: '16px', color: 'var(--text-muted)' }}>配置面板</td>
                            <td style={{ padding: '16px', fontWeight: '500' }}>Python HTTP Server (轻量级 Web 界面)</td>
                          </tr>
                          <tr>
                            <td style={{ padding: '16px', color: 'var(--text-muted)' }}>数据存储</td>
                            <td style={{ padding: '16px', fontWeight: '500' }}>SQLite + YAML 本地存储</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>

                  <section className="section-sm">
                    <div className="callout callout-accent text-center" style={{ marginTop: '24px' }}>
                      <Download style={{ width: '1.5em', height: '1.5em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '12px' }} />
                      <span style={{ fontSize: '1.2em', fontWeight: 'bold', color: 'var(--accent)' }}>获取 Hermes Portable</span>
                      <p className="text-muted" style={{ marginTop: '12px', marginBottom: '16px' }}>
                        构建一次，到处使用
                      </p>
                      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a
                          href="https://github.com/yuluyangguang1/hermes-portable"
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
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px'
                          }}
                        >
                          <HardDrive style={{ width: '16px', height: '16px' }} />
                          下载便携版
                        </a>
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {/* 2. 快速开始 */}
              {activeSection === 'quickstart' && (
                <div className="sidebar-content active">
                  <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <Zap style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                    <h2>快速开始</h2>
                    <p className="text-muted" style={{ fontSize: '1.05em' }}>三步启动你的便携AI助手</p>
                  </div>

                  {/* 步骤概览 */}
                  <section className="section-sm">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
                      <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <div style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            background: 'var(--accent)',
                            color: '#08090a',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.4em',
                            flexShrink: 0
                          }}>1</div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 'bold', fontSize: '1.15em', marginBottom: '6px' }}>插上U盘</div>
                            <div className="text-muted">将 <code>HermesPortable</code> 文件夹复制到U盘根目录</div>
                          </div>
                          <CheckCircle style={{ width: '24px', height: '24px', color: 'var(--accent)' }} />
                        </div>
                      </div>

                      <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <div style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            background: 'var(--accent)',
                            color: '#08090a',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.4em',
                            flexShrink: 0
                          }}>2</div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 'bold', fontSize: '1.15em', marginBottom: '6px' }}>双击启动</div>
                            <div className="text-muted">根据系统选择对应启动器（下方查看详情）</div>
                          </div>
                        </div>
                      </div>

                      <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <div style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            background: 'var(--accent)',
                            color: '#08090a',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.4em',
                            flexShrink: 0
                          }}>3</div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 'bold', fontSize: '1.15em', marginBottom: '6px' }}>配置并使用</div>
                            <div className="text-muted">打开配置页面，选模型、填API Key，开始对话</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* 系统选择 */}
                  <section className="section-sm">
                    <h2>选择你的系统</h2>
                    <div style={{
                      display: 'flex',
                      gap: '8px',
                      marginBottom: '20px',
                      borderBottom: '1px solid var(--border-default)'
                    }}>
                      <button
                        onClick={() => setActiveOS('mac')}
                        style={{
                          padding: '12px 24px',
                          background: activeOS === 'mac' ? 'var(--surface-card)' : 'transparent',
                          border: 'none',
                          borderBottom: activeOS === 'mac' ? '2px solid var(--accent)' : '2px solid transparent',
                          color: activeOS === 'mac' ? 'var(--text-primary)' : 'var(--text-muted)',
                          cursor: 'pointer',
                          fontSize: '0.95em',
                          fontWeight: '500',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        <span style={{ fontSize: '1.2em' }}>🍎</span>
                        macOS
                      </button>
                      <button
                        onClick={() => setActiveOS('windows')}
                        style={{
                          padding: '12px 24px',
                          background: activeOS === 'windows' ? 'var(--surface-card)' : 'transparent',
                          border: 'none',
                          borderBottom: activeOS === 'windows' ? '2px solid var(--accent)' : '2px solid transparent',
                          color: activeOS === 'windows' ? 'var(--text-primary)' : 'var(--text-muted)',
                          cursor: 'pointer',
                          fontSize: '0.95em',
                          fontWeight: '500',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        <span style={{ fontSize: '1.2em' }}>🪟</span>
                        Windows
                      </button>
                      <button
                        onClick={() => setActiveOS('linux')}
                        style={{
                          padding: '12px 24px',
                          background: activeOS === 'linux' ? 'var(--surface-card)' : 'transparent',
                          border: 'none',
                          borderBottom: activeOS === 'linux' ? '2px solid var(--accent)' : '2px solid transparent',
                          color: activeOS === 'linux' ? 'var(--text-primary)' : 'var(--text-muted)',
                          cursor: 'pointer',
                          fontSize: '0.95em',
                          fontWeight: '500',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        <span style={{ fontSize: '1.2em' }}>🐧</span>
                        Linux
                      </button>
                    </div>

                    {activeOS === 'mac' && (
                      <div className="card">
                        <h3 style={{ color: 'var(--accent)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '1.5em' }}>🍎</span>
                          macOS 启动指南
                        </h3>
                        <div style={{ marginBottom: '20px' }}>
                          <div style={{ marginBottom: '12px' }}>
                            <div style={{ fontWeight: '600', marginBottom: '8px', color: 'var(--text-primary)' }}>启动器文件</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-elevated)', padding: '12px 16px', borderRadius: 'var(--radius-md)' }}>
                              <code style={{ flex: 1, background: 'none', padding: 0, color: 'var(--accent)', fontSize: '0.95em' }}>Hermes.command</code>
                              <button
                                onClick={() => navigator.clipboard.writeText('Hermes.command')}
                                style={{
                                  padding: '6px 12px',
                                  borderRadius: 'var(--radius-sm)',
                                  background: 'var(--surface-hover)',
                                  color: 'var(--text-primary)',
                                  fontSize: '0.8em',
                                  fontWeight: '500',
                                  border: '1px solid var(--border-default)',
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px'
                                }}
                              >
                                <Copy style={{ width: '12px', height: '12px' }} />
                                复制
                              </button>
                            </div>
                          </div>
                          <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>
                            <CheckCircle style={{ width: '14px', height: '14px', display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
                            双击 <code>Hermes.command</code> 即可启动
                          </div>
                          <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6', marginTop: '8px' }}>
                            支持 macOS 10.15 及以上版本
                          </div>
                        </div>

                        <div style={{ padding: '16px', background: 'rgba(255,200,0,0.08)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid rgba(255,200,0,0.4)' }}>
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                            <AlertTriangle style={{ width: '18px', height: '18px', color: 'rgba(255,200,0,0.8)', flexShrink: 0, marginTop: '2px' }} />
                            <div>
                              <div style={{ fontWeight: '600', marginBottom: '6px', color: 'var(--text-primary)' }}>首次运行提示</div>
                              <div className="text-muted" style={{ fontSize: '0.88em', lineHeight: '1.6' }}>
                                如果提示"无法验证开发者"，请右键点击文件 → 选择"打开" → 点击"打开"确认
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeOS === 'windows' && (
                      <div className="card">
                        <h3 style={{ color: 'var(--accent)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '1.5em' }}>🪟</span>
                          Windows 启动指南
                        </h3>
                        <div style={{ marginBottom: '20px' }}>
                          <div style={{ marginBottom: '12px' }}>
                            <div style={{ fontWeight: '600', marginBottom: '8px', color: 'var(--text-primary)' }}>启动器文件（推荐）</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-elevated)', padding: '12px 16px', borderRadius: 'var(--radius-md)', marginBottom: '10px' }}>
                              <code style={{ flex: 1, background: 'none', padding: 0, color: 'var(--accent)', fontSize: '0.95em' }}>Hermes.bat</code>
                              <span style={{
                                padding: '4px 10px',
                                borderRadius: 'var(--radius-pill)',
                                background: 'var(--accent)',
                                color: '#08090a',
                                fontSize: '0.7em',
                                fontWeight: '600'
                              }}>原生运行</span>
                            </div>
                            <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>
                              <CheckCircle style={{ width: '14px', height: '14px', display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
                              双击 <code>Hermes.bat</code> 即可启动，无需 WSL
                            </div>
                          </div>

                          <div style={{ marginBottom: '12px' }}>
                            <div style={{ fontWeight: '600', marginBottom: '8px', color: 'var(--text-primary)' }}>备选启动器（WSL2）</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-elevated)', padding: '12px 16px', borderRadius: 'var(--radius-md)', marginBottom: '10px' }}>
                              <code style={{ flex: 1, background: 'none', padding: 0, color: 'var(--text-muted)', fontSize: '0.95em' }}>Hermes-WSL.bat</code>
                            </div>
                            <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>
                              如原生运行遇到问题，可使用此版本（需先安装 WSL2）
                            </div>
                          </div>
                        </div>

                        <div style={{ padding: '16px', background: 'rgba(255,200,0,0.08)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid rgba(255,200,0,0.4)' }}>
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                            <AlertTriangle style={{ width: '18px', height: '18px', color: 'rgba(255,200,0,0.8)', flexShrink: 0, marginTop: '2px' }} />
                            <div>
                              <div style={{ fontWeight: '600', marginBottom: '6px', color: 'var(--text-primary)' }}>安全警告处理</div>
                              <div className="text-muted" style={{ fontSize: '0.88em', lineHeight: '1.6' }}>
                                首次运行如遇安全警告，点击"更多信息" → "仍要运行"
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeOS === 'linux' && (
                      <div className="card">
                        <h3 style={{ color: 'var(--accent)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '1.5em' }}>🐧</span>
                          Linux 启动指南
                        </h3>
                        <div style={{ marginBottom: '20px' }}>
                          <div style={{ marginBottom: '12px' }}>
                            <div style={{ fontWeight: '600', marginBottom: '8px', color: 'var(--text-primary)' }}>启动器文件</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-elevated)', padding: '12px 16px', borderRadius: 'var(--radius-md)' }}>
                              <code style={{ flex: 1, background: 'none', padding: 0, color: 'var(--accent)', fontSize: '0.95em' }}>Hermes.sh</code>
                            </div>
                          </div>
                          <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>
                            在终端中运行：<code style={{ background: 'var(--bg-elevated)', padding: '2px 8px', borderRadius: '4px' }}>./Hermes.sh</code>
                          </div>
                          <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6', marginTop: '8px' }}>
                            或右键文件 → 在终端中打开
                          </div>
                        </div>

                        <div style={{ padding: '16px', background: 'var(--accent-muted)', borderRadius: 'var(--radius-md)' }}>
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                            <CheckCircle style={{ width: '18px', height: '18px', color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }} />
                            <div className="text-muted" style={{ fontSize: '0.88em', lineHeight: '1.6' }}>
                              如果提示没有执行权限，先运行：<code style={{ background: 'var(--bg-elevated)', padding: '2px 8px', borderRadius: '4px' }}>chmod +x Hermes.sh</code>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </section>
                </div>
              )}

              {/* 3. AI提供商 */}
              {activeSection === 'providers' && (
                <div className="sidebar-content active">
                  <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <Globe style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                    <h2>支持的 AI 提供商</h2>
                    <p className="text-muted" style={{ fontSize: '1.05em' }}>自由选择最适合你的AI模型</p>
                  </div>

                  <section className="section-sm">
                    <div className="grid-3" style={{ marginBottom: '32px' }}>
                      <div className="card" style={{ cursor: 'pointer', transition: 'transform 0.2s' }}>
                        <div style={{ marginBottom: '12px' }}>
                          <div style={{
                            padding: '4px 12px',
                            borderRadius: 'var(--radius-pill)',
                            background: 'var(--accent)',
                            color: '#08090a',
                            fontSize: '0.75em',
                            fontWeight: '600',
                            display: 'inline-block'
                          }}>推荐</div>
                        </div>
                        <div className="card-title">OpenRouter</div>
                        <div className="card-desc">聚合平台，一个 Key 用所有模型</div>
                        <div style={{ marginTop: '12px', fontSize: '0.85em', color: 'var(--text-faint)' }}>
                          支持 Claude、GPT-4、Gemini、Llama 等
                        </div>
                      </div>

                      <div className="card">
                        <div className="card-title">Anthropic</div>
                        <div className="card-desc">Claude 系列模型</div>
                        <div style={{ marginTop: '12px', fontSize: '0.85em', color: 'var(--text-faint)' }}>
                          Claude 3.5 Sonnet / Opus / Haiku
                        </div>
                      </div>

                      <div className="card">
                        <div className="card-title">OpenAI</div>
                        <div className="card-desc">GPT-4o / GPT-4.1 系列</div>
                        <div style={{ marginTop: '12px', fontSize: '0.85em', color: 'var(--text-faint)' }}>
                          最通用的AI模型
                        </div>
                      </div>

                      <div className="card">
                        <div style={{
                          padding: '4px 12px',
                          borderRadius: 'var(--radius-pill)',
                          background: 'var(--surface-hover)',
                          color: 'var(--accent)',
                          fontSize: '0.75em',
                          fontWeight: '600',
                          display: 'inline-block',
                          marginBottom: '12px'
                        }}>高性价比</div>
                        <div className="card-title">DeepSeek</div>
                        <div className="card-desc">高性价比，中文优秀</div>
                        <div style={{ marginTop: '12px', fontSize: '0.85em', color: 'var(--text-faint)' }}>
                          V3 / DeepSeek-R1
                        </div>
                      </div>

                      <div className="card">
                        <div className="card-title">Google</div>
                        <div className="card-desc">Gemini 系列模型</div>
                        <div style={{ marginTop: '12px', fontSize: '0.85em', color: 'var(--text-faint)' }}>
                          Gemini 2.0 Pro / Flash
                        </div>
                      </div>

                      <div className="card">
                        <div className="card-title">更多</div>
                        <div className="card-desc">Mistral、xAI、Nous、Ollama</div>
                        <div style={{ marginTop: '12px', fontSize: '0.85em', color: 'var(--text-faint)' }}>
                          支持本地模型运行
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="section-sm">
                    <h2>如何配置 API Key</h2>
                    <div className="card">
                      <ol style={{ paddingLeft: '20px', margin: 0 }}>
                        <li style={{ marginBottom: '12px' }}>双击启动器，首次运行会自动打开配置页面</li>
                        <li style={{ marginBottom: '12px' }}>在「提供商」标签页选择你的AI提供商</li>
                        <li style={{ marginBottom: '12px' }}>填入 API Key，点击「测试连接」</li>
                        <li style={{ marginBottom: '12px' }}>在「模型」标签页选择要使用的模型</li>
                        <li>点击「启动」，开始使用</li>
                      </ol>
                    </div>

                    <div style={{ marginTop: '20px', padding: '16px', background: 'var(--accent-muted)', borderRadius: 'var(--radius-md)' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <Server style={{ width: '18px', height: '18px', color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }} />
                        <div>
                          <div style={{ fontWeight: '600', marginBottom: '6px', color: 'var(--accent)' }}>配置面板地址</div>
                          <div className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.6' }}>
                            访问 <code style={{ background: 'var(--bg-elevated)', padding: '2px 8px', borderRadius: '4px', color: 'var(--accent)' }}>http://127.0.0.1:17520</code>
                          </div>
                          <div className="text-muted" style={{ fontSize: '0.85em', marginTop: '8px' }}>
                            或双击 <code>Hermes-Config.bat</code>（Windows）打开配置面板
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {/* 4. 配置面板 */}
              {activeSection === 'config' && (
                <div className="sidebar-content active">
                  <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <Settings style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                    <h2>配置面板</h2>
                    <p className="text-muted" style={{ fontSize: '1.05em' }}>可视化管理 Hermes 所有设置</p>
                  </div>

                  <section className="section-sm">
                    <h2>访问配置面板</h2>
                    <div className="grid-2" style={{ marginBottom: '24px' }}>
                      <div className="card">
                        <div className="card-title">自动打开</div>
                        <div className="card-desc">首次启动 Hermes 时，配置面板会自动在浏览器中打开</div>
                      </div>
                      <div className="card">
                        <div className="card-title">手动访问</div>
                        <div className="card-desc">在浏览器中访问 <code>http://127.0.0.1:17520</code></div>
                      </div>
                    </div>
                  </section>

                  <section className="section-sm">
                    <h2>面板功能</h2>
                    <div className="grid-2">
                      <div className="card">
                        <Server style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <strong style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '8px', fontSize: '1.05em' }}>提供商</strong>
                        <p className="card-desc">选择 AI 提供商，填入 API Key，测试连接状态</p>
                      </div>
                      <div className="card">
                        <Cpu style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <strong style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '8px', fontSize: '1.05em' }}>模型</strong>
                        <p className="card-desc">选择要使用的 AI 模型，调整参数配置</p>
                      </div>
                      <div className="card">
                        <Settings style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <strong style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '8px', fontSize: '1.05em' }}>设置</strong>
                        <p className="card-desc">终端配置、显示选项、版本更新检查</p>
                      </div>
                      <div className="card">
                        <FileCode style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <strong style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '8px', fontSize: '1.05em' }}>Chat</strong>
                        <p className="card-desc">查看和管理聊天历史记录</p>
                      </div>
                      <div className="card">
                        <Database style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        <strong style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '8px', fontSize: '1.05em' }}>Skills</strong>
                        <p className="card-desc">查看已安装的技能插件</p>
                      </div>
                    </div>
                  </section>

                  <section className="section-sm">
                    <h2>安全说明</h2>
                    <div className="card" style={{ padding: '20px', background: 'var(--accent-muted)' }}>
                      <Shield style={{ width: '1.2em', height: '1.2em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '10px' }} />
                      <strong style={{ color: 'var(--accent)', fontSize: '1.05em' }}>本地运行，数据安全</strong>
                      <p className="text-muted" style={{ marginTop: '12px', lineHeight: '1.7' }}>
                        配置面板仅在本地运行（<code>127.0.0.1</code>），不会暴露到外网。
                        所有配置数据存储在 U 盘的 <code>data/</code> 目录中，拔掉U盘后不留任何痕迹。
                      </p>
                    </div>
                  </section>
                </div>
              )}

              {/* 5. 目录结构 */}
              {activeSection === 'structure' && (
                <div className="sidebar-content active">
                  <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <FolderTree style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                    <h2>目录结构</h2>
                    <p className="text-muted" style={{ fontSize: '1.05em' }}>了解 Hermes Portable 的文件组织</p>
                  </div>

                  <section className="section-sm">
                    <div style={{
                      background: 'var(--bg-elevated)',
                      borderRadius: 'var(--radius-lg)',
                      padding: '24px',
                      border: '1px solid var(--border-default)',
                      marginBottom: '24px'
                    }}>
                      <pre style={{
                        margin: 0,
                        fontFamily: "'SF Mono', 'Fira Code', 'Courier New', monospace",
                        fontSize: '0.9em',
                        lineHeight: '1.8',
                        overflowX: 'auto'
                      }}>
                        <code>
                          <span style={{ color: 'var(--accent)' }}>HermesPortable/</span><br />
                          ├─ <span style={{ color: 'var(--accent)' }}>Hermes.command</span>      <span style={{ color: 'var(--text-faint)' }}># macOS 启动器（双击）</span><br />
                          ├─ <span style={{ color: 'var(--accent)' }}>Hermes.bat</span>          <span style={{ color: 'var(--text-faint)' }}># Windows 启动器（双击，原生运行）</span><br />
                          ├─ <span style={{ color: 'var(--accent)' }}>Hermes-WSL.bat</span>      <span style={{ color: 'var(--text-faint)' }}># Windows WSL2 备选启动器</span><br />
                          ├─ <span style={{ color: 'var(--accent)' }}>Hermes.sh</span>           <span style={{ color: 'var(--text-faint)' }}># Linux 启动器</span><br />
                          ├─ <span style={{ color: 'var(--accent)' }}>Hermes-Config.bat</span>   <span style={{ color: 'var(--text-faint)' }}># Windows 配置面板入口</span><br />
                          ├─ <span style={{ color: 'var(--accent)' }}>python/</span>             <span style={{ color: 'var(--text-faint)' }}># Python 独立运行时（勿删）</span><br />
                          ├─ <span style={{ color: 'var(--accent)' }}>venv/</span>               <span style={{ color: 'var(--text-faint)' }}># 虚拟环境 + 依赖（勿删）</span><br />
                          ├─ <span style={{ color: 'var(--accent)' }}>hermes-agent/</span>      <span style={{ color: 'var(--text-faint)' }}># Hermes 源码（勿删）</span><br />
                          ├─ <span style={{ color: 'var(--accent)' }}>config_server.py</span>   <span style={{ color: 'var(--text-faint)' }}># 配置面板服务</span><br />
                          ├─ <span style={{ color: 'var(--accent)' }}>update.py</span>          <span style={{ color: 'var(--text-faint)' }}># 自动更新模块</span><br />
                          └─ <span style={{ color: 'var(--accent)' }}>data/</span>               <span style={{ color: 'var(--text-faint)' }}># 用户数据（重要！记得备份）</span><br />
                          &nbsp;&nbsp;&nbsp;├─ <span style={{ color: 'var(--accent)' }}>.env</span>            <span style={{ color: 'var(--text-faint)' }}># API Keys ← 唯一需要编辑的文件</span><br />
                          &nbsp;&nbsp;&nbsp;├─ <span style={{ color: 'var(--accent)' }}>config.yaml</span>     <span style={{ color: 'var(--text-faint)' }}># 配置文件</span><br />
                          &nbsp;&nbsp;&nbsp;├─ <span style={{ color: 'var(--accent)' }}>sessions/</span>       <span style={{ color: 'var(--text-faint)' }}># 对话历史</span><br />
                          &nbsp;&nbsp;&nbsp;├─ <span style={{ color: 'var(--accent)' }}>skills/</span>         <span style={{ color: 'var(--text-faint)' }}># 技能插件</span><br />
                          &nbsp;&nbsp;&nbsp;├─ <span style={{ color: 'var(--accent)' }}>memories/</span>       <span style={{ color: 'var(--text-faint)' }}># AI 记忆</span><br />
                          &nbsp;&nbsp;&nbsp;└─ <span style={{ color: 'var(--accent)' }}>cron/</span>           <span style={{ color: 'var(--text-faint)' }}># 定时任务</span><br />
                        </code>
                      </pre>
                    </div>
                  </section>

                  <section className="section-sm">
                    <h2>重要说明</h2>
                    <div className="card" style={{ marginBottom: '16px' }}>
                      <h4 style={{ color: 'var(--accent)', marginBottom: '10px' }}>运行环境（不要修改）</h4>
                      <p className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.7' }}>
                        <code>python/</code>、<code>venv/</code>、<code>hermes-agent/</code> 是 Hermes 的运行环境，
                        不要手动修改这些目录。如果损坏，删除后重新运行构建脚本即可恢复。
                      </p>
                    </div>

                    <div className="card" style={{ padding: '20px', background: 'var(--accent-muted)' }}>
                      <h4 style={{ color: 'var(--accent)', marginBottom: '10px' }}>数据目录（重要，建议备份）</h4>
                      <p className="text-muted" style={{ fontSize: '0.9em', lineHeight: '1.7' }}>
                        <code>data/</code> 目录包含了所有你的个人数据：API Keys、配置、对话历史、技能和记忆。
                        <strong>建议定期备份这个目录</strong>，避免数据丢失。
                      </p>
                    </div>
                  </section>

                  <section className="section-sm">
                    <h2>备份与更新</h2>

                    <div className="card" style={{ marginBottom: '16px' }}>
                      <Download style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                      <strong style={{ color: 'var(--text-primary)', fontSize: '1.05em', marginBottom: '8px', display: 'inline-block' }}>备份</strong>
                      <p className="text-muted" style={{ marginTop: '8px' }}>
                        只需要备份 <code>data/</code> 目录，里面包含了所有个人数据：
                      </p>
                      <ul style={{ marginTop: '12px', paddingLeft: '20px', fontSize: '0.9em', color: 'var(--text-muted)' }}>
                        <li>API Keys（<code>.env</code>）</li>
                        <li>配置（<code>config.yaml</code>）</li>
                        <li>对话历史（<code>sessions/</code>）</li>
                        <li>技能和记忆（<code>skills/</code>、<code>memories/</code>）</li>
                      </ul>
                    </div>

                    <div className="card">
                      <RefreshCw style={{ width: '1em', height: '1em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                      <strong style={{ color: 'var(--text-primary)', fontSize: '1.05em', marginBottom: '8px', display: 'inline-block' }}>更新</strong>
                      <p className="text-muted" style={{ marginTop: '8px' }}>
                        两种方式更新 Hermes：
                      </p>
                      <div style={{ marginTop: '12px' }}>
                        <div style={{ marginBottom: '8px' }}>
                          <strong style={{ color: 'var(--accent)', fontSize: '0.9em' }}>自动更新：</strong>
                          <span className="text-muted" style={{ fontSize: '0.9em' }}> 在配置面板的「设置」标签页，点击「检查更新」</span>
                        </div>
                        <div>
                          <strong style={{ color: 'var(--accent)', fontSize: '0.9em' }}>手动更新：</strong>
                          <code style={{ background: 'var(--bg-elevated)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.85em' }}>
                            cd hermes-agent && git pull
                          </code>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {/* 6. 常见问题 */}
              {activeSection === 'faq' && (
                <div className="sidebar-content active">
                  <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <HelpCircle style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                    <h2>常见问题</h2>
                    <p className="text-muted" style={{ fontSize: '1.05em' }}>遇到问题？这里有答案</p>
                  </div>

                  <section className="section-sm">
                    <div className="card" style={{ marginBottom: '16px' }}>
                      <h4 style={{ color: 'var(--text-primary)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <AlertTriangle style={{ width: '16px', height: '16px', color: 'var(--accent)' }} />
                        启动后提示找不到 Python？
                      </h4>
                      <p className="text-muted" style={{ lineHeight: '1.7' }}>
                        确保 <code>python/</code> 目录存在且包含 Python 可执行文件。
                        如果损坏，删除 <code>python/</code> 和 <code>venv/</code> 目录，
                        然后重新运行构建脚本来恢复。
                      </p>
                    </div>

                    <div className="card" style={{ marginBottom: '16px' }}>
                      <h4 style={{ color: 'var(--text-primary)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <AlertTriangle style={{ width: '16px', height: '16px', color: 'var(--accent)' }} />
                        配置面板打不开？
                      </h4>
                      <p className="text-muted" style={{ lineHeight: '1.7' }}>
                        检查端口 <code>17520</code> 是否被占用。
                        配置面板只在本地运行（<code>127.0.0.1</code>），不会暴露到外网。
                        如果端口被占用，可以关闭占用该端口的程序。
                      </p>
                    </div>

                    <div className="card" style={{ marginBottom: '16px' }}>
                      <h4 style={{ color: 'var(--text-primary)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <AlertTriangle style={{ width: '16px', height: '16px', color: 'var(--accent)' }} />
                        API Key 测试失败？
                      </h4>
                      <ul style={{ marginTop: '12px', paddingLeft: '20px', color: 'var(--text-muted)', lineHeight: '1.7' }}>
                        <li style={{ marginBottom: '8px' }}>检查 Key 是否正确（不要有多余空格）</li>
                        <li style={{ marginBottom: '8px' }}>检查网络连接（某些提供商需要代理）</li>
                        <li style={{ marginBottom: '8px' }}>检查账户余额是否充足</li>
                      </ul>
                    </div>

                    <div className="card" style={{ marginBottom: '16px' }}>
                      <h4 style={{ color: 'var(--text-primary)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <AlertTriangle style={{ width: '16px', height: '16px', color: 'var(--accent)' }} />
                        Windows 上双击 .bat 没反应？
                      </h4>
                      <p className="text-muted" style={{ lineHeight: '1.7' }}>
                        右键 <code>Hermes.bat</code> → 以管理员身份运行。
                        如果仍然没反应，打开 CMD，手动运行 <code>Hermes.bat</code> 查看错误信息。
                        如果原生运行遇到兼容性问题，可尝试 <code>Hermes-WSL.bat</code>（需要安装 WSL2）。
                      </p>
                    </div>

                    <div className="card" style={{ marginBottom: '16px' }}>
                      <h4 style={{ color: 'var(--text-primary)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <AlertTriangle style={{ width: '16px', height: '16px', color: 'var(--accent)' }} />
                        如何更换模型？
                      </h4>
                      <p className="text-muted" style={{ lineHeight: '1.7' }}>
                        打开配置面板（<code>http://127.0.0.1:17520</code>），
                        在「模型」标签页选择新模型，或直接编辑 <code>data/config.yaml</code>
                        中的 <code>model.default</code> 字段。
                      </p>
                    </div>

                    <div className="card">
                      <h4 style={{ color: 'var(--text-primary)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Shield style={{ width: '16px', height: '16px', color: 'var(--accent)' }} />
                        数据安全吗？
                      </h4>
                      <p className="text-muted" style={{ lineHeight: '1.7' }}>
                        所有数据存储在 U 盘的 <code>data/</code> 目录中，
                        <strong>不写入宿主机</strong>。拔掉 U 盘后，宿主机上不会留下任何痕迹。
                        建议定期备份 <code>data/</code> 目录。
                      </p>
                    </div>
                  </section>

                  <section className="section-sm">
                    <div className="callout callout-accent text-center" style={{ padding: '24px' }}>
                      <MessageCircleQuestion style={{ width: '1.5em', height: '1.5em', color: 'var(--accent)', display: 'inline', verticalAlign: 'middle', marginRight: '12px' }} />
                      <span style={{ fontSize: '1.1em', fontWeight: 'bold', color: 'var(--accent)' }}>还有问题？</span>
                      <p className="text-muted" style={{ marginTop: '12px', marginBottom: '16px' }}>
                        获取更多帮助
                      </p>
                      <a
                        href="https://github.com/yuluyangguang1/hermes-portable"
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
                        访问 GitHub 仓库
                      </a>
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
