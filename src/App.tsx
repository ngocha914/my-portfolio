export default function App() {
  return (
    <>
      <nav className="site-nav" aria-label="メインナビゲーション">
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#links">Links</a>
      </nav>

      <section id="hero" style={{ padding: '0px 0px 10px', textAlign: 'center' }}>
        <h1 style={{ padding: '0px 0px 20px' }}>Web Engineer & PM</h1>
        <p style={{ maxWidth: '640px', margin: '0 auto 32px', color: 'var(--text)', lineHeight: '1.6' }}>
          大学祭公式Webサイトのプロジェクトマネージャー（PM）を担当。
          <br />
          React / Next.js によるフロントエンド開発経験を活かし、チームでのサイト制作に取り組んでいます。
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn-primary">制作物を見る</a>
          <a href="#links" className="btn-secondary">お問い合わせ</a>
        </div>
      </section>

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '0 auto', maxWidth: '680px' }} />

      <section id="about" style={{ padding: '30px 0 0', maxWidth: '680px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '16px', textAlign: 'left' }}>About & Qualifications</h2>
        <div style={{
          background: '#f3f4f6',
          border: '1px solid #e5e4e7',
          borderRadius: '8px',
          padding: '20px 24px',
          textAlign: 'left',
          boxSizing: 'border-box'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '14px', lineHeight: '1.6', color: '#1b1315' }}>
            <div>
              <strong style={{ color: '#08060d', display: 'block', marginBottom: '2px' }}>所属</strong>
              <span>東洋大学 情報連携学部（INIAD） / 2025.04 入学</span>
            </div>

            <div>
              <strong style={{ color: '#08060d', display: 'block', marginBottom: '4px' }}>興味・関心</strong>
              <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <li>React / TypeScript を用いたフロントエンド開発</li>
                <li>チームでのプロダクト開発</li>
              </ul>
            </div>

            <div>
              <strong style={{ color: '#08060d', display: 'block', marginBottom: '4px' }}>資格</strong>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{
                  background: '#e5e4e7',
                  color: '#08060d',
                  border: '1px solid #d0cfd3',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  国家資格
                </span>
                <span>基本情報技術者試験（FE）取得済み / 2026.04</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '30px auto', maxWidth: '680px' }} />

      {/* --- EXPERIENCE --- */}
      <section id="experience" style={{ padding: '0px', maxWidth: '680px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '16px', textAlign: 'left' }}>Experience</h2>

        <div style={{
          background: '#f3f4f6',
          border: '1px solid #e5e4e7',
          borderRadius: '8px',
          padding: '24px',
          margin: '0',
          textAlign: 'left',
          boxSizing: 'border-box'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{
              background: '#e5e4e7',
              color: '#08060d',
              border: '1px solid #d0cfd3',
              padding: '2px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              fontWeight: 'bold'
            }}>
              2026.08（4 Days）
            </span>
            <span style={{ fontSize: '13px', color: '#6b6375' }}>Summer Intern / Hackathon</span>
          </div>

          <h3 style={{ margin: '0 0 12px', color: '#08060d', fontSize: '20px', wordBreak: 'break-word' }}>
            株式会社スタディスト サマーインターンシップ
          </h3>

          <p style={{ fontSize: '14px', lineHeight: '1.6', margin: '0 0 16px', color: '#1b1315' }}>
            マニュアル作成・共有システム「Teachme Biz」において、Gemini APIを活用したメディア品質の自動診断・改善アシスト機能を開発。学生3名チームで課題定義から実装までを主導し、最終日にCTOおよびメンター陣へ成果発表を行いました。
          </p>

          <div style={{ marginBottom: '16px', fontSize: '14px', lineHeight: '1.6', color: '#1b1315' }}>
            <strong style={{ color: '#08060d' }}>取り組みと学び:</strong>
            <ul style={{ margin: '8px 0 0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <li>Gemini APIのプロンプト設計・出力構造の最適化によるスコアリング精度の安定化</li>
              <li>RailsバックエンドとのAPI連携改修、およびVue.jsを用いたアラートUI・画面遷移の実装</li>
              <li>GitHubを用いたプルリクエストベースのチーム開発とタスク優先順位の管理</li>
            </ul>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <code>Gemini API</code>
            <code>Vue.js</code>
            <code>Ruby on Rails</code>
            <code>Prompt Engineering</code>
            <code>Git/GitHub</code>
          </div>
        </div>
      </section>

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '30px auto', maxWidth: '680px' }} />

      {/* --- PROJECTS --- */}
      <section id="projects" style={{ padding: '0px', maxWidth: '680px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '16px', textAlign: 'left' }}>Projects</h2>

        {/* 2026年（PM） */}
        <div style={{
          background: '#f3f4f6',
          border: '1px solid #e5e4e7',
          borderRadius: '8px',
          padding: '24px',
          margin: '0 0 24px 0',
          textAlign: 'left',
          boxSizing: 'border-box'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{
              background: 'rgba(140, 90, 60, 0.1)',
              color: '#8c5a3c',
              border: '1px solid rgba(140, 90, 60, 0.4)',
              padding: '2px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              fontWeight: 'bold'
            }}>
              2026.05 ~ 現在
            </span>
            <span style={{ fontSize: '13px', color: '#6b6375' }}>Project Manager</span>
          </div>

          <h3 style={{ margin: '0 0 12px', color: '#08060d', fontSize: '20px', wordBreak: 'break-word' }}>
            東洋大学 第10回赤羽台祭 公式サイト制作（PM）
          </h3>
          <p style={{ fontSize: '14px', lineHeight: '1.6', margin: '0 0 16px', color: '#1b1315' }}>
            Webサイト開発において、プロジェクトマネージャーおよびフロントエンド開発を担当。昨年の開発経験を活かしてスケジュール策定やチーム内の連携を主導し、直前の仕様調整や本番デプロイまで粘り強くやり切り、期日通りのサイト公開を実現しました。また、UI/UXの改善やPDF閲覧等の仕様定義など、ユーザー体験を意識した機能実装にも貢献しました。
          </p>

          <div style={{ marginBottom: '16px', fontSize: '14px', lineHeight: '1.6', color: '#1b1315' }}>
            <strong style={{ color: '#08060d' }}>担当と成果:</strong>
            <ul style={{ margin: '8px 0 0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <li>12人の制作チームで、プロジェクトマネージャーとして進行を管理</li>
              <li>開催期間2日間でアクティブユーザー3,206人、表示回数2.6万回を記録</li>
              <li>プロジェクトマネージャーとして、スケジュール策定・チーム内連携・仕様調整を主導</li>
              <li>フロントエンド開発と本番デプロイまで担当し、期日通りのサイト公開を実現</li>
              <li>PDF閲覧などの仕様を整理し、来場者の使いやすさを意識したUI/UX改善に貢献</li>
            </ul>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
            <code>PM</code>
            <code>Tanstack Start</code>
            <code>React</code>
            <code>TypeScript</code>
            <code>Figma</code>
            <code>Git/GitHub</code>
          </div>

            <a
            href="https://akabanedai-fes.com/10/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ display: 'inline-block' }}
          >
            サイトを見る↗︎
          </a>
        </div>

        {/* 2026年（オセロ Webアプリ） */}
        <div style={{
          background: '#f3f4f6',
          border: '1px solid #e5e4e7',
          borderRadius: '8px',
          padding: '24px',
          margin: '0 0 24px 0',
          textAlign: 'left',
          boxSizing: 'border-box'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{
              background: '#e5e4e7',
              color: '#08060d',
              border: '1px solid #d0cfd3',
              padding: '2px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              fontWeight: 'bold'
            }}>
              2025.07 ~
            </span>
            <span style={{ fontSize: '13px', color: '#6b6375' }}>Personal Project</span>
          </div>

          <h3 style={{ margin: '0 0 12px', color: '#08060d', fontSize: '20px', wordBreak: 'break-word' }}>
            オセロ Webアプリケーション
          </h3>
          <p style={{ fontSize: '14px', lineHeight: '1.6', margin: '0 0 16px', color: '#1b1315' }}>
            Next.js 15 / TypeScript を用いたブラウザ向けオセロゲーム。盤面状態の管理と8方向の挟み込み・反転判定および勝敗判定ロジックを実装。
          </p>

          <div style={{ marginBottom: '16px', fontSize: '14px', lineHeight: '1.6', color: '#1b1315' }}>
            <strong style={{ color: '#08060d' }}>取り組みと工夫:</strong>
            <ul style={{ margin: '8px 0 0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <li>8×8マスの盤面状態をモデル化し、クリックマスから8方向の挟み込み・反転条件を探索・実行するアルゴリズムを TypeScript で型安全に実装</li>
              <li>ESLint 9 (Flat Config) や Stylelint、happy-css-modules による厳格な静的解析とコード品質の担保</li>
            </ul>
          </div>

          <div style={{ marginBottom: '16px', fontSize: '14px', lineHeight: '1.6', color: '#1b1315' }}>
            <strong style={{ color: '#08060d' }}>今後の展望（Roadmap）:</strong>
            <ul style={{ margin: '8px 0 0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <li>合法手（配置可能マス）のハイライト表示およびホバー時の反転プレビュー</li>
              <li>手詰まり時の自動パス判定・勝敗モーダル表示と一手戻す（Undo）機能</li>
              <li>ミニマックス法・αβ探索を用いた探索AI（CPU対戦）の実装</li>
            </ul>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              href="https://othello-phi.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              プレイする↗︎
            </a>
            <a
              href="https://github.com/ngocha914/othello"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              GitHub↗︎
            </a>
          </div>
        </div>

        {/* 2025年（Frontend） */}
        <div style={{
          background: '#f3f4f6',
          border: '1px solid #e5e4e7',
          borderRadius: '8px',
          padding: '24px',
          margin: '0',
          textAlign: 'left',
          boxSizing: 'border-box'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{
              background: '#e5e4e7',
              color: '#08060d',
              border: '1px solid #d0cfd3',
              padding: '2px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              fontWeight: 'bold'
            }}>
              2025.06 ~ 2025.11
            </span>
            <span style={{ fontSize: '13px', color: '#6b6375' }}>Frontend Developer</span>
          </div>

          <h3 style={{ margin: '0 0 12px', color: '#08060d', fontSize: '20px', wordBreak: 'break-word' }}>
            東洋大学 第9回赤羽台祭 公式サイト制作
          </h3>

          <p style={{ fontSize: '14px', lineHeight: '1.6', margin: '0 0 16px', color: '#1b1315' }}>
            多くの外部来場者に向けた情報発信を行うため、制作チームの一員として「タイムテーブル」および「ご来場の際の注意点」など主要2ページの実装を担当。
            Figmaを用いたデザイン部との連携や、スマートフォン閲覧を考慮した徹底的なレスポンシブ対応を実施しました。
          </p>

          <div style={{ marginBottom: '16px', fontSize: '14px', lineHeight: '1.6', color: '#1b1315' }}>
            <strong style={{ color: '#08060d' }}>担当と成果:</strong>
            <ul style={{ margin: '8px 0 0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <li>9人の制作チームの一員として、主要ページの実装を担当</li>
              <li>タイムテーブルとご来場の際の注意点という主要2ページの実装を担当</li>
              <li>Figmaのデザインをもとに、スマートフォンでも崩れないレスポンシブUIを実現</li>
              <li>デザイン部と連携し、外部来場者向けの情報を分かりやすく整理</li>
            </ul>
          </div>

          <div style={{ marginBottom: '16px', fontSize: '14px', lineHeight: '1.6', color: '#1b1315' }}>
            <strong style={{ color: '#08060d' }}>取り組みと学び:</strong>
            <ul style={{ margin: '8px 0 0', paddingLeft: '20px' }}>
              <li>先輩が書いたコードを参考に、React/Next.jsの適切な書き方や設計手法を学びながら実装</li>
              <li>Figmaで作成されたデザインの意図を汲み取り、レイアウトや表示が崩れないよう忠実にコードへ再現</li>
            </ul>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
            <code>Next.js</code>
            <code>React</code>
            <code>TypeScript</code>
            <code>Figma</code>
            <code>Git/GitHub</code>
          </div>

          <a
            href="https://akabanedai-fes.com/09/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ display: 'inline-block' }}
          >
            サイトを見る↗︎
          </a>
        </div>

        {/* 授業制作（OpenGL作品のWeb再現） */}
        <div style={{
          background: '#f3f4f6',
          border: '1px solid #e5e4e7',
          borderRadius: '8px',
          padding: '24px',
          margin: '24px 0 0 0',
          textAlign: 'left',
          boxSizing: 'border-box'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{
              background: '#e5e4e7',
              color: '#08060d',
              border: '1px solid #d0cfd3',
              padding: '2px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              fontWeight: 'bold'
            }}>
              授業制作
            </span>
            <span style={{ fontSize: '13px', color: '#6b6375' }}>Web Graphics</span>
          </div>

          <h3 style={{ margin: '0 0 12px', color: '#08060d', fontSize: '20px', wordBreak: 'break-word' }}>
            ぷるぷるプリン
          </h3>
          <p style={{ fontSize: '14px', lineHeight: '1.6', margin: '0 0 16px', color: '#1b1315' }}>
            授業でOpenGLを使って制作した作品を、Webブラウザ上で再現したインタラクティブ作品。頂点をドラッグしてプリンを変形させながら、柔らかな動きを体験できます。
          </p>

          <div style={{ marginBottom: '16px', fontSize: '14px', lineHeight: '1.6', color: '#1b1315' }}>
            <strong style={{ color: '#08060d' }}>取り組みと学び:</strong>
            <ul style={{ margin: '8px 0 0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <li>OpenGLで制作した表現を、HTML / CSS / JavaScriptを用いてWeb上に再現</li>
              <li>Canvas APIによる描画と、ドラッグ操作に応じたインタラクションを実装</li>
            </ul>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
            <code>HTML</code>
            <code>CSS</code>
            <code>JavaScript</code>
            <code>Canvas API</code>
            <code>OpenGL</code>
          </div>

          <a
            href="https://pudding-web-fawn.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ display: 'inline-block' }}
          >
            作品を見る↗︎
          </a>
        </div>
      </section>

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '30px auto', maxWidth: '680px' }} />

      <section id="links" style={{ padding: '0 0 30px', maxWidth: '680px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '16px', textAlign: 'left' }}>Links</h2>

        <div style={{
          background: '#f3f4f6',
          border: '1px solid #e5e4e7',
          borderRadius: '8px',
          padding: '20px 24px',
          textAlign: 'left',
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div>
            <h3 style={{ fontSize: '16px', color: '#08060d', margin: '0 0 4px' }}>GitHub</h3>
            <p style={{ fontSize: '13px', color: '#6b6375', margin: 0 }}>個人制作物や学習中のコードリポジトリを公開しています。</p>
          </div>

          <a
            href="https://github.com/ngocha914"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            GitHub を見る↗︎
          </a>
        </div>

        <div style={{
          background: '#f3f4f6',
          border: '1px solid #e5e4e7',
          borderRadius: '8px',
          padding: '20px 24px',
          marginTop: '24px',
          textAlign: 'left',
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div>
            <h3 style={{ fontSize: '16px', color: '#08060d', margin: '0 0 4px' }}>Contact</h3>
            <p style={{ fontSize: '13px', color: '#6b6375', margin: 0 }}>ポートフォリオに関するご連絡・お問い合わせはこちらから受け付けています。</p>
          </div>

          <a
            href="https://forms.gle/nt1zQ4MFSA5ds5WR6"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            フォームを開く↗︎
          </a>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer style={{
        padding: '30px 0 0px',
        textAlign: 'center',
        borderTop: '1px solid var(--border)',
        maxWidth: '680px',
        margin: '0 auto'
      }}>
        <p style={{ fontSize: '12px', color: '#6b6375', margin: 0 }}>
          © 2026 Portfolio. All rights reserved.
        </p>
      </footer>
    </>
  );
}
