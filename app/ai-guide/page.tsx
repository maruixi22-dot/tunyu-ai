import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Lightbulb,
  FileText,
  Palette,
  BarChart3,
  Wrench,
  Smile,
  Briefcase,
  Zap,
  Rocket,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react';

export default function AIGuidePage() {
  return (
    <>
      <Navbar />

      <div className="page">
        <div className="container">
          {/* Hero */}
          <section className="hero hero-glow" style={{ paddingBottom: '40px' }}>
            <Lightbulb style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
            <h1>AI 这么火，到底是个啥？</h1>
            <p className="text-muted" style={{ maxWidth: '700px', margin: '0 auto', lineHeight: '1.8', fontSize: '1.05em' }}>
              简单说，AI 就是能"思考"的电脑程序。你跟它对话，它理解你的意思，然后帮你干活。<br />
              就像雇了一个超级聪明的助手，24小时待命，啥都会一点。
            </p>
          </section>

          {/* AI能帮你干啥 */}
          <section className="section-sm">
            <h2>现在的 AI 能帮你干啥？</h2>
            <div className="grid-2">
              <div className="card">
                <FileText style={{ width: '1em', height: '1em', color: 'var(--accent)', marginBottom: '12px' }} />
                <div style={{ color: 'var(--accent)', fontSize: '1.2em', marginBottom: '12px' }}>写东西</div>
                <p className="card-desc">
                  写报告、写文案、写邮件、写代码、写翻译...只要有文字需求，它都能帮忙。
                  告诉它写什么、写给谁、什么风格，它就能生成初稿。
                </p>
              </div>
              <div className="card">
                <Palette style={{ width: '1em', height: '1em', color: 'var(--accent)', marginBottom: '12px' }} />
                <div style={{ color: 'var(--accent)', fontSize: '1.2em', marginBottom: '12px' }}>做设计</div>
                <p className="card-desc">
                  生成图片、P图、做海报、剪视频...描述一下你想要的，AI 就能给你出图。
                  日常使用绰绰有余，而且改起来特别快。
                </p>
              </div>
              <div className="card">
                <BarChart3 style={{ width: '1em', height: '1em', color: 'var(--accent)', marginBottom: '12px' }} />
                <div style={{ color: 'var(--accent)', fontSize: '1.2em', marginBottom: '12px' }}>处理数据</div>
                <p className="card-desc">
                  表格太多、数据太乱？丢给 AI，它能帮你整理、分析、找规律、做报表。
                  再复杂的数据，给它几句指令就能变清晰。
                </p>
              </div>
              <div className="card">
                <Wrench style={{ width: '1em', height: '1em', color: 'var(--accent)', marginBottom: '12px' }} />
                <div style={{ color: 'var(--accent)', fontSize: '1.2em', marginBottom: '12px' }}>自动干活</div>
                <p className="card-desc">
                  这是重点！AI 不只是对话，它还能帮你操作电脑：自动发邮件、自动整理文件、
                  自动抓取数据...设置好一次，就能重复干一万次。
                </p>
              </div>
            </div>
          </section>

          {/* 各类AI工具对比 */}
          <section className="section-sm">
            <h2>各类 AI 工具对比</h2>

            {/* 第一类 */}
            <div className="callout callout-dark" style={{ marginBottom: '24px' }}>
              <Wrench style={{ width: '1em', height: '1em', display: 'inline', verticalAlign: 'middle', marginRight: '8px', color: 'var(--accent)' }} />
              <span style={{ fontWeight: 'bold', fontSize: '1.1em' }}>第一类：极客的"乐高"（深度玩家/开发者）</span>
            </div>
              <div className="grid-3" style={{ marginBottom: '32px' }}>
                <div className="card">
                  <div className="card-title">OpenClaw</div>
                  <div className="card-desc" style={{ marginBottom: '12px' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>AI 界的"万能遥控器"</strong>
                    <br />
                    能像真人一样操作你的电脑，帮你点鼠标、开网页、自动干活。
                  </div>
                  <div style={{ borderTop: '1px solid var(--border-default)', paddingTop: '12px', fontSize: '0.85em', lineHeight: '1.7' }}>
                    <div className="text-muted">
                      <strong style={{ color: 'var(--text-primary)' }}>适合谁：</strong>喜欢折腾、想让 AI 替自己打工的人
                    </div>
                    <div className="text-muted">
                      <strong style={{ color: 'var(--accent)' }}>✓ 优点：</strong>自由度最高，能定制"电子员工"
                    </div>
                    <div className="text-muted">
                      <strong style={{ color: '#ff6b35' }}>✗ 缺点：</strong>有门槛，普通人看了会头大
                    </div>
                  </div>
                </div>
                <div className="card">
                  <div className="card-title">Claude Code</div>
                  <div className="card-desc" style={{ marginBottom: '12px' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>AI 界的"资深架构师"</strong>
                    <br />
                    直接住进你的代码库里干活。写代码、改bug，样样精通。
                  </div>
                  <div style={{ borderTop: '1px solid var(--border-default)', paddingTop: '12px', fontSize: '0.85em', lineHeight: '1.7' }}>
                    <div className="text-muted">
                      <strong style={{ color: 'var(--text-primary)' }}>适合谁：</strong>程序员、写代码的运营
                    </div>
                    <div className="text-muted">
                      <strong style={{ color: 'var(--accent)' }}>✓ 优点：</strong>脑子极好使，代码逻辑严密
                    </div>
                    <div className="text-muted">
                      <strong style={{ color: '#ff6b35' }}>✗ 缺点：</strong>除了写代码，啥也不会
                    </div>
                  </div>
                </div>
                <div className="card">
                  <div className="card-title">Hermes</div>
                  <div className="card-desc" style={{ marginBottom: '12px' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>AI 界的"万能插线板"</strong>
                    <br />
                    把世界顶级的 AI 都接进来。一个窗口用遍全球 AI。
                  </div>
                  <div style={{ borderTop: '1px solid var(--border-default)', paddingTop: '12px', fontSize: '0.85em', lineHeight: '1.7' }}>
                    <div className="text-muted">
                      <strong style={{ color: 'var(--text-primary)' }}>适合谁：</strong>想要干净界面、随时换模型的人
                    </div>
                    <div className="text-muted">
                      <strong style={{ color: 'var(--accent)' }}>✓ 优点：</strong>颜值高，一个窗口用遍全球 AI
                    </div>
                    <div className="text-muted">
                      <strong style={{ color: '#ff6b35' }}>✗ 缺点：</strong>只是个"壳子"
                    </div>
                  </div>
                </div>
              </div>

            {/* 第二类 */}
            <div className="callout callout-dark" style={{ marginBottom: '24px' }}>
              <Briefcase style={{ width: '1em', height: '1em', display: 'inline', verticalAlign: 'middle', marginRight: '8px', color: 'var(--accent)' }} />
              <span style={{ fontWeight: 'bold', fontSize: '1.1em' }}>第二类：职场的"外挂"（生产力工具）</span>
            </div>
            <div className="grid-2" style={{ marginBottom: '32px' }}>
                <div className="card">
                  <div className="card-title">Kimi</div>
                  <div className="card-desc" style={{ marginBottom: '12px' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>AI 界的"文档消灭者"</strong>
                    <br />
                    不管是20万字的报告还是做PPT，喂给它就完事了。
                  </div>
                  <div style={{ borderTop: '1px solid var(--border-default)', paddingTop: '12px', fontSize: '0.85em', lineHeight: '1.7' }}>
                    <div className="text-muted">
                      <strong style={{ color: 'var(--accent)' }}>✓ 优点：</strong>记性好、读得快，PPT框架很稳
                    </div>
                    <div className="text-muted">
                      <strong style={{ color: '#ff6b35' }}>✗ 缺点：</strong>偶尔会"幻觉"
                    </div>
                  </div>
                </div>
                <div className="card">
                  <div className="card-title">智谱 GLM</div>
                  <div className="card-desc" style={{ marginBottom: '12px' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>AI 界的"学霸学长"</strong>
                    <br />
                    清华出身，中文底蕴深，写论文、查学术资料是一绝。
                  </div>
                  <div style={{ borderTop: '1px solid var(--border-default)', paddingTop: '12px', fontSize: '0.85em', lineHeight: '1.7' }}>
                    <div className="text-muted">
                      <strong style={{ color: 'var(--accent)' }}>✓ 优点：</strong>学术能力极强
                    </div>
                    <div className="text-muted">
                      <strong style={{ color: '#ff6b35' }}>✗ 缺点：</strong>有点"老干部"气质
                    </div>
                  </div>
                </div>
                <div className="card">
                  <div className="card-title">通义千问</div>
                  <div className="card-desc" style={{ marginBottom: '12px' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>AI 界的"性价比之王"</strong>
                    <br />
                    大厂出品，啥都能干，免费额度大。
                  </div>
                  <div style={{ borderTop: '1px solid var(--border-default)', paddingTop: '12px', fontSize: '0.85em', lineHeight: '1.7' }}>
                    <div className="text-muted">
                      <strong style={{ color: 'var(--accent)' }}>✓ 优点：</strong>各项全能，免费额度大
                    </div>
                    <div className="text-muted">
                      <strong style={{ color: '#ff6b35' }}>✗ 缺点：</strong>没啥明显个性
                    </div>
                  </div>
                </div>
                <div className="card">
                  <div className="card-title">MiniMax (海螺)</div>
                  <div className="card-desc" style={{ marginBottom: '12px' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>AI 界的"百变声优"</strong>
                    <br />
                    声音最像真人，还能根据图片编故事。
                  </div>
                  <div style={{ borderTop: '1px solid var(--border-default)', paddingTop: '12px', fontSize: '0.85em', lineHeight: '1.7' }}>
                    <div className="text-muted">
                      <strong style={{ color: 'var(--accent)' }}>✓ 优点：</strong>声音有感情，看图说话极强
                    </div>
                    <div className="text-muted">
                      <strong style={{ color: '#ff6b35' }}>✗ 缺点：</strong>逻辑思维稍弱
                    </div>
                  </div>
                </div>
              </div>

            {/* 第三类 */}
            <div className="callout callout-dark" style={{ marginBottom: '24px' }}>
              <Smile style={{ width: '1em', height: '1em', display: 'inline', verticalAlign: 'middle', marginRight: '8px', color: 'var(--accent)' }} />
              <span style={{ fontWeight: 'bold', fontSize: '1.1em' }}>第三类：生活中的"玩伴"（多媒体与聊天）</span>
            </div>
            <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
              <div className="card-title">豆包</div>
              <div className="card-desc" style={{ marginBottom: '12px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>AI 界的"贴心小秘书"</strong>
                <br />
                字节出品，随时随地、随叫随到。
              </div>
              <div style={{ borderTop: '1px solid var(--border-default)', paddingTop: '12px', fontSize: '0.85em', lineHeight: '1.7' }}>
                <div className="text-muted">
                  <strong style={{ color: 'var(--accent)' }}>✓ 优点：</strong>说话好听，搜东西贼快
                </div>
                <div className="text-muted">
                  <strong style={{ color: '#ff6b35' }}>✗ 缺点：</strong>是来陪你解闷的，不是帮你改BUG的
                </div>
              </div>
            </div>

            {/* 总结建议 */}
            <div style={{ textAlign: 'center', marginTop: '32px', padding: '32px', background: 'var(--surface-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)' }}>
              <Lightbulb style={{ width: '1.8em', height: '1.8em', display: 'inline', verticalAlign: 'middle', color: 'var(--accent)', marginRight: '12px' }} />
              <span style={{ fontSize: '1.3em', fontWeight: 'bold', color: 'var(--accent)' }}>总结建议</span>
              <div className="grid-3" style={{ marginTop: '24px' }}>
                <div style={{ padding: '20px', textAlign: 'center' }}>
                  <Smile style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                  <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>想省心</div>
                  <div className="text-muted">选豆包或通义<br />"傻瓜相机"</div>
                </div>
                <div style={{ padding: '20px', textAlign: 'center' }}>
                  <Zap style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                  <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>想效率</div>
                  <div className="text-muted">选Kimi或智谱<br />"办公套件"</div>
                </div>
                <div style={{ padding: '20px', textAlign: 'center' }}>
                  <Rocket style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                  <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>想创业/折腾</div>
                  <div className="text-muted">选OpenClaw<br />"重型武器"</div>
                </div>
              </div>
            </div>
          </section>

          {/* 你属于哪一类 */}
          <section className="section-sm">
            <h2>你属于哪一类？</h2>
            <div className="grid-2" style={{ marginBottom: '24px' }}>
              <div className="people-card">
                <h4>01 企业高层/管理成员</h4>
                <div className="text-muted">CEO、CTO、CIO 等战略决策者</div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '12px' }}>需要了解AI对企业的价值，制定AI战略。</p>
                <div className="rec">
                  <strong style={{ color: 'var(--accent)' }}>推荐：</strong>OpenClaw · 通义千问/豆包 · 联系我们定制方案
                </div>
              </div>
              <div className="people-card">
                <h4>02 中层管理者/业务负责人</h4>
                <div className="text-muted">部门经理、团队主管</div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '12px' }}>AI落地的关键推动者，需要学习实践方法。</p>
                <div className="rec">
                  <strong style={{ color: 'var(--accent)' }}>推荐：</strong>OpenClaw · Kimi · 豆包/千问
                </div>
              </div>
              <div className="people-card">
                <h4>03 职能部门同学</h4>
                <div className="text-muted">市场、销售、客服、运营</div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '12px' }}>发现AI在业务场景中的应用机会。</p>
                <div className="rec">
                  <strong style={{ color: 'var(--accent)' }}>推荐：</strong>豆包/千问(文案) · OpenClaw(自动化) · 通义千问(数据)
                </div>
              </div>
              <div className="people-card">
                <h4>04 自由职业者/创业者</h4>
                <div className="text-muted">自媒体、一人公司、大学生创业者</div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '12px' }}>搭建属于你的人生管理系统。</p>
                <div className="rec">
                  <strong style={{ color: 'var(--accent)' }}>推荐：</strong>豆包/MiniMax(创作) · OpenClaw(全能) · 通义千问(免费起步)
                </div>
              </div>
            </div>
          </section>

          {/* 10个真实场景 */}
          <section className="section-sm">
            <h2>AI 落地实战：10个真实场景</h2>
            <div className="grid-2">
              <div className="scene-card">
                <h4>1. 自动生成周报</h4>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>告诉AI你这周干了啥，它帮你整理成格式规范的周报。</p>
              </div>
              <div className="scene-card">
                <h4>2. 整理会议纪要</h4>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>录音转文字后丢给AI，自动总结重点、待办事项、决策结果。</p>
              </div>
              <div className="scene-card">
                <h4>3. 客户邮件自动回复</h4>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>设置好模板，AI自动识别邮件内容，生成回复草稿。</p>
              </div>
              <div className="scene-card">
                <h4>4. 文档快速阅读</h4>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>几百页的PDF？Kimi帮你5分钟读完，找出关键信息。</p>
              </div>
              <div className="scene-card">
                <h4>5. 一键生成PPT</h4>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>Kimi能根据你的大纲或文档自动生成PPT，省时省力。</p>
              </div>
              <div className="scene-card">
                <h4>6. 代码辅助开发</h4>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>描述需求，AI帮你写代码框架。改bug、加功能。</p>
              </div>
              <div className="scene-card">
                <h4>7. 社交媒体内容</h4>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>小红书、抖音脚本？AI帮你生成爆款文案。</p>
              </div>
              <div className="scene-card">
                <h4>8. 学习新技能</h4>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>想学啥就问AI，用最简单的方式解释，比看书快。</p>
              </div>
              <div className="scene-card">
                <h4>9. 竞品分析</h4>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>扔给竞争对手的资料，AI帮你分析优劣势。</p>
              </div>
              <div className="scene-card">
                <h4>10. 个人知识库</h4>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>把笔记、文档喂给AI，建立自己的知识库。</p>
              </div>
            </div>
          </section>

          {/* 总结建议 */}
          <div className="callout callout-accent text-center" style={{ marginTop: '32px' }}>
            <Lightbulb style={{ width: '1em', height: '1em', display: 'inline', verticalAlign: 'middle', marginRight: '8px', color: 'var(--accent)' }} />
            <span style={{ fontWeight: 'bold', fontSize: '1.1em' }}>总结建议</span>
            <div className="grid-3" style={{ marginTop: '16px' }}>
              <div style={{ padding: '20px', textAlign: 'center' }}>
                <Smile style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>想省心</div>
                <div className="text-muted">选豆包或通义<br />"傻瓜相机"</div>
              </div>
              <div style={{ padding: '20px', textAlign: 'center' }}>
                <Zap style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>想效率</div>
                <div className="text-muted">选Kimi或智谱<br />"办公套件"</div>
              </div>
              <div style={{ padding: '20px', textAlign: 'center' }}>
                <Rocket style={{ width: '2.5em', height: '2.5em', color: 'var(--accent)', marginBottom: '12px' }} />
                <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>想创业/折腾</div>
                <div className="text-muted">选OpenClaw<br />"重型武器"</div>
              </div>
            </div>
          </div>

          {/* 重要提醒 */}
          <div className="callout callout-accent text-center" style={{ marginTop: '48px' }}>
            <AlertTriangle style={{ width: '1.8em', height: '1.8em', display: 'inline', verticalAlign: 'middle', color: 'var(--accent)', marginRight: '12px' }} />
            <span style={{ fontSize: '1.3em', fontWeight: 'bold', color: 'var(--accent)' }}>重要提醒</span>
            <p className="text-muted" style={{ marginTop: '16px', lineHeight: '1.8' }}>
              AI 是工具，不是神。<strong style={{ color: 'var(--text-primary)' }}>它不会替你思考，只能帮你执行。</strong><br />
              真正的价值在于：<strong style={{ color: 'var(--accent)' }}>你知道要做什么，AI 帮你做得更快。</strong>
            </p>
            <div className="grid-2" style={{ maxWidth: '500px', margin: '24px auto 0' }}>
              <div style={{ background: 'var(--accent-muted)', padding: '24px', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
                <CheckCircle style={{ width: '2em', height: '2em', color: 'var(--accent)', marginBottom: '8px' }} />
                <div style={{ color: 'var(--text-primary)', fontWeight: '600' }}>AI 擅长的</div>
                <div className="text-muted" style={{ fontSize: '0.88em', marginTop: '8px' }}>重复性工作 · 数据处理 · 内容生成</div>
              </div>
              <div style={{ background: 'rgba(255,107,53,0.08)', padding: '24px', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
                <XCircle style={{ width: '2em', height: '2em', color: '#ff6b35', marginBottom: '8px' }} />
                <div style={{ color: 'var(--text-primary)', fontWeight: '600' }}>AI 不擅长的</div>
                <div className="text-muted" style={{ fontSize: '0.88em', marginTop: '8px' }}>创造性决策 · 承担责任 · 人情世故</div>
              </div>
            </div>
          </div>

          {/* 入门建议 */}
          <div className="callout callout-dark text-center" style={{ marginTop: '32px' }}>
            <Rocket style={{ width: '1.8em', height: '1.8em', display: 'inline', verticalAlign: 'middle', color: 'var(--accent)', marginRight: '12px' }} />
            <span style={{ fontSize: '1.3em', fontWeight: 'bold', color: 'var(--accent)' }}>建议从这里开始</span>
            <p className="text-muted" style={{ marginTop: '16px', lineHeight: '1.8' }}>
              如果你是 AI 小白，先从简单的开始：<strong style={{ color: 'var(--accent)' }}>豆包 / 通义千问 / Kimi</strong><br />
              用熟了再考虑深入
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '24px', flexWrap: 'wrap' }}>
              <a href="/openclaw" style={{ padding: '10px 24px', borderRadius: 'var(--radius-pill)', background: 'var(--accent)', color: '#08090a', fontSize: '0.95em', fontWeight: '600', textDecoration: 'none', display: 'inline-block' }}>
                了解 OpenClaw
              </a>
              <a href="/about" style={{ padding: '10px 24px', borderRadius: 'var(--radius-pill)', background: 'var(--surface-card)', color: 'var(--text-primary)', fontSize: '0.95em', fontWeight: '600', border: '1px solid var(--border-default)', textDecoration: 'none', display: 'inline-block' }}>
                需要帮助？
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
