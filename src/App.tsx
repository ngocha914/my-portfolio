export default function App() {
  return (
    <>
      <nav className="site-nav" aria-label="メインナビゲーション">
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#links">Links</a>
      </nav>

      <section id="hero" className="hero-section">
        <h1 className="hero-title">Web Engineer & PM</h1>
        <p className="hero-description">
          大学祭公式Webサイトのプロジェクトマネージャー（PM）を担当。
          <br />
          React / Next.js によるフロントエンド開発経験を活かし、チームでのサイト制作に取り組んでいます。
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn-primary">制作物を見る</a>
          <a href="#links" className="btn-secondary">お問い合わせ</a>
        </div>
      </section>

      <hr className="section-divider section-divider-first" />

      <section id="about" className="about-section">
        <h2 className="section-title">About & Qualifications</h2>
        <div className="info-card">
          <div className="info-list">
            <div>
              <strong className="info-label">所属</strong>
              <span>東洋大学 情報連携学部（INIAD） / 2025.04 入学</span>
            </div>

            <div>
              <strong className="info-label">興味・関心</strong>
              <ul className="interests-list">
                <li>React / TypeScript を用いたフロントエンド開発</li>
                <li>チームでのプロダクト開発</li>
              </ul>
            </div>

            <div>
              <strong className="info-label">資格</strong>
              <div className="info-row">
                <span className="badge">
                  国家資格
                </span>
                <span>基本情報技術者試験（FE）取得済み / 2026.04</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* --- EXPERIENCE --- */}
      <section id="experience" className="content-section">
        <h2 className="section-title">Experience</h2>

        <div className="experience-card">
          <div className="card-meta">
            <span className="badge">
              2026.08（4 Days）
            </span>
            <span className="card-role">Summer Intern / Hackathon</span>
          </div>

          <h3 className="card-title">
            株式会社スタディスト サマーインターンシップ
          </h3>

          <p className="card-description">
            マニュアル作成・共有システム「Teachme Biz」において、Gemini APIを活用したメディア品質の自動診断・改善アシスト機能を開発。学生3名チームで課題定義から実装までを主導し、最終日にCTOおよびメンター陣へ成果発表を行いました。
          </p>

          <div className="card-details">
            <strong className="details-heading">取り組みと学び:</strong>
            <ul className="details-list">
              <li>Gemini APIのプロンプト設計・出力構造の最適化によるスコアリング精度の安定化</li>
              <li>RailsバックエンドとのAPI連携改修、およびVue.jsを用いたアラートUI・画面遷移の実装</li>
              <li>GitHubを用いたプルリクエストベースのチーム開発とタスク優先順位の管理</li>
            </ul>
          </div>

          <div className="tech-list">
            <code>Gemini API</code>
            <code>Vue.js</code>
            <code>Ruby on Rails</code>
            <code>Prompt Engineering</code>
            <code>Git/GitHub</code>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* --- PROJECTS --- */}
      <section id="projects" className="content-section">
        <h2 className="section-title">Projects</h2>

        {/* 2026年（PM） */}
        <div className="project-card">
          <div className="card-meta">
            <span className="project-date">
              2026.05 ~ 現在
            </span>
            <span className="card-role">Project Manager</span>
          </div>

          <h3 className="card-title">
            東洋大学 第10回赤羽台祭 公式サイト制作（PM）
          </h3>
          <p className="card-description">
            Webサイト開発において、プロジェクトマネージャーおよびフロントエンド開発を担当。昨年の開発経験を活かしてスケジュール策定やチーム内の連携を主導し、直前の仕様調整や本番デプロイまで粘り強くやり切り、期日通りのサイト公開を実現しました。また、UI/UXの改善やPDF閲覧等の仕様定義など、ユーザー体験を意識した機能実装にも貢献しました。
          </p>

          <div className="card-details">
            <strong className="details-heading">担当と成果:</strong>
            <ul className="details-list">
              <li>12人の制作チームで、プロジェクトマネージャーとして進行を管理</li>
              <li>開催期間2日間でアクティブユーザー3,206人、表示回数2.6万回を記録</li>
              <li>プロジェクトマネージャーとして、スケジュール策定・チーム内連携・仕様調整を主導</li>
              <li>フロントエンド開発と本番デプロイまで担当し、期日通りのサイト公開を実現</li>
              <li>PDF閲覧などの仕様を整理し、来場者の使いやすさを意識したUI/UX改善に貢献</li>
            </ul>
          </div>

          <div className="tech-list tech-list-spaced">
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
            className="btn-primary card-link"
          >
            サイトを見る↗︎
          </a>
        </div>

        {/* 2026年（オセロ Webアプリ） */}
        <div className="project-card">
          <div className="card-meta">
            <span className="badge">
              2025.07 ~
            </span>
            <span className="card-role">Personal Project</span>
          </div>

          <h3 className="card-title">
            オセロ Webアプリケーション
          </h3>
          <p className="card-description">
            Next.js 15 / TypeScript を用いたブラウザ向けオセロゲーム。盤面状態の管理と8方向の挟み込み・反転判定および勝敗判定ロジックを実装。
          </p>

          <div className="card-details">
            <strong className="details-heading">取り組みと工夫:</strong>
            <ul className="details-list">
              <li>8×8マスの盤面状態をモデル化し、クリックマスから8方向の挟み込み・反転条件を探索・実行するアルゴリズムを TypeScript で型安全に実装</li>
              <li>ESLint 9 (Flat Config) や Stylelint、happy-css-modules による厳格な静的解析とコード品質の担保</li>
            </ul>
          </div>

          <div className="card-details">
            <strong className="details-heading">今後の展望（Roadmap）:</strong>
            <ul className="details-list">
              <li>合法手（配置可能マス）のハイライト表示およびホバー時の反転プレビュー</li>
              <li>手詰まり時の自動パス判定・勝敗モーダル表示と一手戻す（Undo）機能</li>
              <li>ミニマックス法・αβ探索を用いた探索AI（CPU対戦）の実装</li>
            </ul>
          </div>

          <div className="project-actions">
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
        <div className="experience-card">
          <div className="card-meta">
            <span className="badge">
              2025.06 ~ 2025.11
            </span>
            <span className="card-role">Frontend Developer</span>
          </div>

          <h3 className="card-title">
            東洋大学 第9回赤羽台祭 公式サイト制作
          </h3>

          <p className="card-description">
            多くの外部来場者に向けた情報発信を行うため、制作チームの一員として「タイムテーブル」および「ご来場の際の注意点」など主要2ページの実装を担当。
            Figmaを用いたデザイン部との連携や、スマートフォン閲覧を考慮した徹底的なレスポンシブ対応を実施しました。
          </p>

          <div className="card-details">
            <strong className="details-heading">担当と成果:</strong>
            <ul className="details-list">
              <li>9人の制作チームの一員として、主要ページの実装を担当</li>
              <li>タイムテーブルとご来場の際の注意点という主要2ページの実装を担当</li>
              <li>Figmaのデザインをもとに、スマートフォンでも崩れないレスポンシブUIを実現</li>
              <li>デザイン部と連携し、外部来場者向けの情報を分かりやすく整理</li>
            </ul>
          </div>

          <div className="card-details">
            <strong className="details-heading">取り組みと学び:</strong>
            <ul className="details-list details-list-compact">
              <li>先輩が書いたコードを参考に、React/Next.jsの適切な書き方や設計手法を学びながら実装</li>
              <li>Figmaで作成されたデザインの意図を汲み取り、レイアウトや表示が崩れないよう忠実にコードへ再現</li>
            </ul>
          </div>

          <div className="tech-list tech-list-spaced">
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
            className="btn-primary card-link"
          >
            サイトを見る↗︎
          </a>
        </div>

        {/* 授業制作（OpenGL作品のWeb再現） */}
        <div className="project-card project-card-last">
          <div className="card-meta">
            <span className="badge">
              授業制作
            </span>
            <span className="card-role">Web Graphics</span>
          </div>

          <h3 className="card-title">
            ぷるぷるプリン
          </h3>
          <p className="card-description">
            授業でOpenGLを使って制作した作品を、Webブラウザ上で再現したインタラクティブ作品。頂点をドラッグしてプリンを変形させながら、柔らかな動きを体験できます。
          </p>

          <div className="card-details">
            <strong className="details-heading">取り組みと学び:</strong>
            <ul className="details-list">
              <li>OpenGLで制作した表現を、HTML / CSS / JavaScriptを用いてWeb上に再現</li>
              <li>Canvas APIによる描画と、ドラッグ操作に応じたインタラクションを実装</li>
            </ul>
          </div>

          <div className="tech-list tech-list-spaced">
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
            className="btn-primary card-link"
          >
            作品を見る↗︎
          </a>
        </div>
      </section>

      <hr className="section-divider" />

      <section id="links" className="links-section">
        <h2 className="section-title">Links</h2>

        <div className="link-card">
          <div>
            <h3 className="link-card-title">GitHub</h3>
            <p className="link-card-description">個人制作物や学習中のコードリポジトリを公開しています。</p>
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

        <div className="link-card contact-card">
          <div>
            <h3 className="link-card-title">Contact</h3>
            <p className="link-card-description">ポートフォリオに関するご連絡・お問い合わせはこちらから受け付けています。</p>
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
      <footer className="site-footer">
        <p className="footer-note">
          © 2026 Portfolio. All rights reserved.
        </p>
      </footer>
    </>
  );
}
