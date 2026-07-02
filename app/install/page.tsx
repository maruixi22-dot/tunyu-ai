'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Download, Terminal, Check, ChevronDown, ChevronUp, Copy, Zap, Globe, Cpu, Code, FileText, Table, Megaphone, Headphones, Database, Workflow, Microscope, Key, FolderOpen, Bot, Sparkles, Monitor, TrendingUp } from 'lucide-react';

// 使用 lucide-react 的标准图标
const PresentationIcon = Monitor;
const TrendingIcon = TrendingUp;

export default function InstallPage() {
  const [activeOs, setActiveOs] = useState<'mac' | 'windows'>('mac');
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // 产品列表
  const products = [
    {
      name: 'Claude',
      desc: '最强代码、办公、写作 AI',
      features: ['macOS', 'Windows（PowerShell）', '自动安装依赖', '自动配置环境'],
      icon: Sparkles
    },
    {
      name: 'OpenClaw',
      desc: '本地 AI Agent，支持自动操作电脑',
      features: ['支持 Browser', '支持 MCP', '支持 Tool Calling'],
      icon: Bot
    },
    {
      name: 'Hermes',
      desc: 'AI 工作助手',
      features: ['聊天', '浏览器', '文件管理', 'AI Agent'],
      icon: Globe
    },
    {
      name: 'Codex',
      desc: 'OpenAI 最新 Coding Agent',
      features: ['写代码', '修改项目', '自动完成任务'],
      icon: Code
    }
  ];

  // 模型列表
  const modelCategories = [
    {
      title: '国内模型',
      models: [
        { name: 'MiniMax', model: 'MiniMax-Text-01', desc: '推荐速度快，成本低' },
        { name: 'Kimi', model: 'moonshot-v1-auto', desc: '月之暗面，长文本能力优秀' },
        { name: 'DeepSeek', model: 'deepseek-chat', desc: '性价比高' },
        { name: '智谱 GLM', model: 'glm-5', desc: '支持免费额度' },
        { name: '通义千问', model: 'qwen-turbo', desc: '阿里云官方模型' },
        { name: '豆包', model: 'doubao-1.5-pro', desc: '字节跳动模型' }
      ]
    },
    {
      title: '国外模型',
      models: [
        { name: 'Claude Sonnet 4', model: 'Anthropic', desc: '支持 Coding、MCP、Agent' },
        { name: 'GPT-4o', model: 'OpenAI', desc: '多模态模型' },
        { name: 'Codex', model: 'OpenAI', desc: '专业代码 Agent' },
        { name: 'Gemini', model: 'Google', desc: '多模态，预留接入' }
      ]
    },
    {
      title: '开源模型',
      models: [
        { name: 'Groq', model: 'Llama 3.3', desc: '极速推理' },
        { name: 'SiliconFlow', model: '多模型支持', desc: 'Qwen、DeepSeek、GLM、Llama、Gemma、Mistral、Yi、InternLM、Phi' }
      ]
    }
  ];

  // 功能列表
  const features = [
    { name: 'AI 助理', icon: Bot },
    { name: 'AI 编程', icon: Code },
    { name: 'AI 写文章', icon: FileText },
    { name: 'AI 做 PPT', icon: PresentationIcon },
    { name: 'AI 做 Excel', icon: Table },
    { name: 'AI 自媒体', icon: Megaphone },
    { name: 'AI 运营', icon: TrendingIcon },
    { name: 'AI 客服', icon: Headphones },
    { name: 'AI 数据分析', icon: Database },
    { name: 'AI 浏览网页', icon: Globe },
    { name: 'AI 文件管理', icon: FolderOpen },
    { name: 'AI 自动办公', icon: Workflow },
    { name: 'AI 工作流', icon: Workflow },
    { name: 'AI Agent', icon: Bot },
    { name: 'MCP 工具', icon: Key },
    { name: 'Browser Use', icon: Globe },
    { name: '本地知识库', icon: Database },
    { name: '多模型切换', icon: Zap }
  ];

  // 服务列表
  const services = [
    '一键安装',
    '远程安装',
    'Windows',
    'macOS',
    'API 配置',
    '国内模型接入',
    '国外模型接入',
    '持续更新',
    '技术支持'
  ];

  // FAQ 列表
  const faqs = [
    {
      q: '安装需要什么条件？',
      a: '只需一台电脑（Windows 或 macOS），无需任何代码基础。我们的安装脚本会自动处理所有依赖和环境配置。'
    },
    {
      q: '安装后立即可以使用哪些模型？',
      a: '安装完成后即可使用 Claude、OpenAI、DeepSeek、Kimi、通义千问、豆包、GLM 等主流模型。部分模型需要提供自己的 API Key。'
    },
    {
      q: '数据安全吗？',
      a: '完全安全。所有数据存储在本地，不上传到任何第三方服务器。您可以随时查看和删除数据。'
    },
    {
      q: '如何获取技术支持？',
      a: '我们提供远程协助安装服务，也可以通过微信联系我们获取技术支持。'
    },
    {
      q: '支持哪些系统？',
      a: '目前支持 macOS 和 Windows 系统。Linux 系统正在开发中。'
    }
  ];

  const getInstallCommand = () => {
    if (activeOs === 'mac') {
      return 'curl -fsSL https://tunyu.ai/install.sh | bash';
    }
    return 'irm https://tunyu.ai/install.ps1 | iex';
  };

  return (
    <>
      <Navbar />

      <div className="page">
        {/* Hero */}
        <section className="hero hero-glow">
          <div style={{ fontSize: '2.5em', marginBottom: '16px' }}>
            <Download style={{ width: '1em', height: '1em', color: 'var(--accent)' }} />
          </div>
          <h1>
            一键安装<span className="highlight">所有热门 AI</span>
          </h1>
          <p className="subtitle">
            无需配置环境，无需代码基础。支持 Windows / macOS
          </p>

          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '24px', flexWrap: 'wrap' }}>
            <span className="tag">远程协助安装</span>
            <span className="tag">本地部署</span>
            <span className="tag">API 接入</span>
            <span className="tag">持续更新</span>
          </div>

          <button className="btn-primary" style={{ marginTop: '32px', fontSize: '1.1em', padding: '14px 40px' }}>
            一键安装
          </button>

          <div style={{ marginTop: '48px', fontSize: '0.9em', color: 'var(--text-muted)' }}>
            安装完成即可使用：Claude · OpenClaw · Hermes · Codex · ChatGPT · DeepSeek · Kimi · GLM · Qwen · MiniMax · 豆包 · Groq · SiliconFlow
          </div>
        </section>

        {/* 支持的产品 */}
        <section className="section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <span className="overline">支持的产品</span>
              <h2>一键安装，开箱即用</h2>
            </div>

            <div className="grid-2" style={{ maxWidth: '900px', margin: '0 auto' }}>
              {products.map((product, index) => {
                const Icon = product.icon;
                return (
                  <div key={index} className="card" style={{ cursor: 'pointer' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                      <div className="card-icon" style={{ marginBottom: 0 }}>
                        <Icon style={{ width: '24px', height: '24px' }} />
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1.1em', marginBottom: '4px' }}>{product.name}</h3>
                        <p className="text-muted" style={{ fontSize: '0.85em' }}>{product.desc}</p>
                      </div>
                    </div>
                    <div style={{ marginTop: '16px' }}>
                      {product.features.map((feature, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82em', color: 'var(--text-muted)', marginBottom: '6px' }}>
                          <Check style={{ width: '14px', height: '14px', color: 'var(--accent)' }} />
                          {feature}
                        </div>
                      ))}
                    </div>
                    <button
                      className="btn-primary"
                      style={{ marginTop: '16px', width: '100%', padding: '10px 16px', fontSize: '0.9em' }}
                    >
                      安装 {product.name}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 安装命令 */}
        <section className="section" style={{ background: 'var(--bg-panel)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <span className="overline">终端安装</span>
              <h2>一条命令，完成安装</h2>
            </div>

            <div style={{ maxWidth: '700px', margin: '0 auto' }}>
              {/* OS 切换 */}
              <div className="os-tabs">
                <button
                  className={`os-tab ${activeOs === 'mac' ? 'active' : ''}`}
                  onClick={() => setActiveOs('mac')}
                >
                  macOS
                </button>
                <button
                  className={`os-tab ${activeOs === 'windows' ? 'active' : ''}`}
                  onClick={() => setActiveOs('windows')}
                >
                  Windows
                </button>
              </div>

              {/* 命令框 */}
              <div className="cmd-box">
                <Terminal style={{ width: '20px', height: '20px', color: 'var(--accent)' }} />
                <code>{getInstallCommand()}</code>
                <button
                  className="btn-copy"
                  onClick={() => handleCopy(getInstallCommand())}
                >
                  {copied ? '已复制' : '复制命令'}
                </button>
              </div>

              <div style={{ marginTop: '32px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                <div className="card-sm" style={{ textAlign: 'center' }}>
                  <Check style={{ width: '20px', height: '20px', color: 'var(--accent)', margin: '0 auto 8px' }} />
                  <div style={{ fontSize: '0.85em', color: 'var(--text-muted)' }}>自动安装依赖</div>
                </div>
                <div className="card-sm" style={{ textAlign: 'center' }}>
                  <Check style={{ width: '20px', height: '20px', color: 'var(--accent)', margin: '0 auto 8px' }} />
                  <div style={{ fontSize: '0.85em', color: 'var(--text-muted)' }}>自动配置环境</div>
                </div>
                <div className="card-sm" style={{ textAlign: 'center' }}>
                  <Check style={{ width: '20px', height: '20px', color: 'var(--accent)', margin: '0 auto 8px' }} />
                  <div style={{ fontSize: '0.85em', color: 'var(--text-muted)' }}>安装即用</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 支持的模型 */}
        <section className="section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <span className="overline">支持的模型</span>
              <h2>安装完成后可直接连接</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
              {modelCategories.map((category, catIndex) => (
                <div key={catIndex}>
                  <h3 style={{ marginBottom: '24px', color: 'var(--accent)' }}>{category.title}</h3>
                  <div className="grid-3">
                    {category.models.map((model, modelIndex) => (
                      <div key={modelIndex} className="card-sm">
                        <h4 style={{ marginBottom: '4px' }}>{model.name}</h4>
                        <div className="text-muted" style={{ fontSize: '0.75em', marginBottom: '8px' }}>{model.model}</div>
                        <div style={{ fontSize: '0.8em', color: 'var(--text-faint)' }}>{model.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 安装后即可体验 */}
        <section className="section" style={{ background: 'var(--bg-panel)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <span className="overline">功能体验</span>
              <h2>安装完成后即可体验</h2>
            </div>

            <div className="grid-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="card-sm" style={{ textAlign: 'center', padding: '20px 12px' }}>
                    <Icon style={{ width: '24px', height: '24px', color: 'var(--accent)', margin: '0 auto 12px' }} />
                    <div style={{ fontSize: '0.85em', color: 'var(--text-muted)' }}>{feature.name}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 我们提供 */}
        <section className="section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <span className="overline">服务保障</span>
              <h2>我们提供</h2>
            </div>

            <div className="grid-3" style={{ maxWidth: '700px', margin: '0 auto' }}>
              {services.map((service, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.1em' }}>
                  <Check style={{ width: '20px', height: '20px', color: 'var(--accent)' }} />
                  {service}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" style={{ background: 'var(--bg-panel)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <span className="overline">常见问题</span>
              <h2>FAQ</h2>
            </div>

            <div style={{ maxWidth: '700px', margin: '0 auto' }}>
              {faqs.map((faq, index) => (
                <div key={index} style={{ marginBottom: '16px' }}>
                  <button
                    onClick={() => toggleFaq(index)}
                    style={{
                      width: '100%',
                      padding: '20px 24px',
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-default)',
                      borderRadius: 'var(--radius-md)',
                      color: 'var(--text-primary)',
                      fontSize: '1em',
                      fontWeight: '500',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      transition: 'all var(--transition-fast)'
                    }}
                  >
                    {faq.q}
                    {openFaq === index ? (
                      <ChevronUp style={{ width: '20px', height: '20px', color: 'var(--accent)' }} />
                    ) : (
                      <ChevronDown style={{ width: '20px', height: '20px', color: 'var(--text-muted)' }} />
                    )}
                  </button>
                  {openFaq === index && (
                    <div
                      style={{
                        marginTop: '8px',
                        padding: '20px 24px',
                        background: 'var(--surface-card)',
                        border: '1px solid var(--border-default)',
                        borderTop: 'none',
                        borderRadius: '0 0 var(--radius-md) var(--radius-md)',
                        color: 'var(--text-muted)',
                        lineHeight: '1.6',
                        animation: 'panelFade 300ms var(--ease)'
                      }}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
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
                maxWidth: '700px',
                margin: '0 auto'
              }}
            >
              <h2 style={{ marginBottom: '16px' }}>准备好开始了吗？</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '1.1em' }}>
                一条命令，开启你的 AI 之旅
              </p>
              <button className="btn-primary" style={{ fontSize: '1.1em', padding: '14px 40px' }}>
                一键安装
              </button>
              <div style={{ marginTop: '24px', fontSize: '0.9em', color: 'var(--text-muted)' }}>
                或 <Link href="/about" style={{ color: 'var(--accent)' }}>联系我们要远程协助</Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
