import { useEffect, useState } from 'react';
import { PortfolioCard } from './components/PortfolioCard';

const ExternalLink = ({ href, children, secondary = false, cardLink = false }: {
  href: string;
  children: string;
  secondary?: boolean;
  cardLink?: boolean;
}) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={`${secondary ? 'btn-secondary' : 'btn-primary'}${cardLink ? ' card-link' : ''}`}>
    {children}
  </a>
);

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 400);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  return (
    <>
      <nav className="site-nav" aria-label="メインナビゲーション">
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#links">Links</a>
      </nav>

      <section id="hero" className="hero-section">
        <h1 className="hero-title">Web Engineer &amp; PM</h1>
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
        <h2 className="section-title">About &amp; Qualifications</h2>
        <div className="info-card">
          <div className="info-list">
            <div><strong className="info-label">所属</strong><span>東洋大学 情報連携学部（INIAD） / 2025.04 入学</span></div>
            <div>
              <strong className="info-label">興味・関心</strong>
              <ul className="interests-list">
                <li>React / TypeScript を用いたフロントエンド開発</li>
                <li>チームでのプロダクト開発</li>
                <li>AI・データサイエンスを活用したサービス開発</li>
              </ul>
            </div>
            <div>
              <strong className="info-label">資格</strong>
              <div className="info-row"><span className="badge">国家資格</span><span>基本情報技術者試験（FE）取得済み / 2026.04</span></div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      <section id="experience" className="content-section">
        <h2 className="section-title">Experience</h2>
        <PortfolioCard
          kind="experience" date="2026.08（4 Days）" role="Summer Intern / Hackathon"
          title="株式会社スタディスト サマーインターンシップ"
          description="マニュアル作成・共有システム「Teachme Biz」において、Gemini APIを活用したメディア品質の自動診断・改善アシスト機能を開発。学生3名チームで課題定義から実装までを主導し、最終日にCTOおよびメンター陣へ成果発表を行いました。"
          sections={[{ heading: '取り組みと学び:', items: [
            'Gemini APIのプロンプト設計・出力構造の最適化によるスコアリング精度の安定化',
            'RailsバックエンドとのAPI連携改修、およびVue.jsを用いたアラートUI・画面遷移の実装',
            'GitHubを用いたプルリクエストベースのチーム開発とタスク優先順位の管理',
          ] }]}
          technologies={['Gemini API', 'Vue.js', 'Ruby on Rails', 'Prompt Engineering', 'Git/GitHub']}
        />
      </section>

      <hr className="section-divider" />

      <section id="projects" className="content-section">
        <h2 className="section-title">Projects</h2>
        <PortfolioCard
          kind="project" date="2026.05 ~ 現在" dateStyle="project" role="Project Manager"
          title="東洋大学 第10回赤羽台祭 公式サイト制作（PM）"
          description="Webサイト開発において、プロジェクトマネージャーおよびフロントエンド開発を担当。昨年の開発経験を活かしてスケジュール策定やチーム内の連携を主導し、直前の仕様調整や本番デプロイまで粘り強くやり切り、期日通りのサイト公開を実現しました。また、UI/UXの改善やPDF閲覧等の仕様定義など、ユーザー体験を意識した機能実装にも貢献しました。"
          sections={[{ heading: '担当と成果:', items: [
            '12人の制作チームで、プロジェクトマネージャーとして進行を管理',
            '開催期間2日間でアクティブユーザー3,206人、表示回数2.6万回を記録',
            'プロジェクトマネージャーとして、スケジュール策定・チーム内連携・仕様調整を主導',
            'フロントエンド開発と本番デプロイまで担当し、期日通りのサイト公開を実現',
            'PDF閲覧などの仕様を整理し、来場者の使いやすさを意識したUI/UX改善に貢献',
          ] }]}
          technologies={['PM', 'Tanstack Start', 'React', 'TypeScript', 'Figma', 'Git/GitHub']}
          actions={<ExternalLink href="https://akabanedai-fes.com/10/" cardLink>サイトを見る↗︎</ExternalLink>}
        />

        <PortfolioCard
          kind="project" date="2025.07 ~" role="Personal Project"
          title="オセロ Webアプリケーション"
          description="Next.js 15 / TypeScript を用いたブラウザ向けオセロゲーム。盤面状態の管理と8方向の挟み込み・反転判定および勝敗判定ロジックを実装。"
          sections={[
            { heading: '取り組みと工夫:', items: [
              '8×8マスの盤面状態をモデル化し、クリックマスから8方向の挟み込み・反転条件を探索・実行するアルゴリズムを TypeScript で型安全に実装',
              'ESLint 9 (Flat Config) や Stylelint、happy-css-modules による厳格な静的解析とコード品質の担保',
            ] },
            { heading: '今後の展望（Roadmap）:', items: [
              '合法手（配置可能マス）のハイライト表示およびホバー時の反転プレビュー',
              '手詰まり時の自動パス判定・勝敗モーダル表示と一手戻す（Undo）機能',
              'ミニマックス法・αβ探索を用いた探索AI（CPU対戦）の実装',
            ] },
          ]}
          actions={<div className="project-actions">
            <ExternalLink href="https://othello-phi.vercel.app/">プレイする↗︎</ExternalLink>
            <ExternalLink href="https://github.com/ngocha914/othello" secondary>GitHub↗︎</ExternalLink>
          </div>}
        />

        <PortfolioCard
          kind="experience" date="2025.06 ~ 2025.11" role="Frontend Developer"
          title="東洋大学 第9回赤羽台祭 公式サイト制作"
          description="多くの外部来場者に向けた情報発信を行うため、制作チームの一員として「タイムテーブル」および「ご来場の際の注意点」など主要2ページの実装を担当。Figmaを用いたデザイン部との連携や、スマートフォン閲覧を考慮した徹底的なレスポンシブ対応を実施しました。"
          sections={[
            { heading: '担当と成果:', items: [
              '9人の制作チームの一員として、主要ページの実装を担当',
              'タイムテーブルとご来場の際の注意点という主要2ページの実装を担当',
              'Figmaのデザインをもとに、スマートフォンでも崩れないレスポンシブUIを実現',
              'デザイン部と連携し、外部来場者向けの情報を分かりやすく整理',
            ] },
            { heading: '取り組みと学び:', compact: true, items: [
              '先輩が書いたコードを参考に、React/Next.jsの適切な書き方や設計手法を学びながら実装',
              'Figmaで作成されたデザインの意図を汲み取り、レイアウトや表示が崩れないよう忠実にコードへ再現',
            ] },
          ]}
          technologies={['Next.js', 'React', 'TypeScript', 'Figma', 'Git/GitHub']}
          actions={<ExternalLink href="https://akabanedai-fes.com/09/" cardLink>サイトを見る↗︎</ExternalLink>}
        />

        <PortfolioCard
          kind="project" date="授業制作" role="Web Graphics"
          title="ぷるぷるプリン"
          description="授業でOpenGLを使って制作した作品を、Webブラウザ上で再現したインタラクティブ作品。頂点をドラッグしてプリンを変形させながら、柔らかな動きを体験できます。"
          sections={[{ heading: '取り組みと学び:', items: [
            'OpenGLで制作した表現を、HTML / CSS / JavaScriptを用いてWeb上に再現',
            'Canvas APIによる描画と、ドラッグ操作に応じたインタラクションを実装',
          ] }]}
          technologies={['HTML', 'CSS', 'JavaScript', 'Canvas API', 'OpenGL']}
          actions={<ExternalLink href="https://pudding-web-fawn.vercel.app/" cardLink>作品を見る↗︎</ExternalLink>}
          last
        />
      </section>

      <hr className="section-divider" />

      <section id="links" className="links-section">
        <h2 className="section-title">Links</h2>
        <div className="link-card">
          <div><h3 className="link-card-title">GitHub</h3><p className="link-card-description">個人制作物や学習中のコードリポジトリを公開しています。</p></div>
          <ExternalLink href="https://github.com/ngocha914">GitHub を見る↗︎</ExternalLink>
        </div>
        <div className="link-card contact-card">
          <div><h3 className="link-card-title">Contact</h3><p className="link-card-description">ポートフォリオに関するご連絡・お問い合わせはこちらから受け付けています。</p></div>
          <ExternalLink href="https://forms.gle/nt1zQ4MFSA5ds5WR6">フォームを開く↗︎</ExternalLink>
        </div>
      </section>

      <footer className="site-footer">
        <p className="footer-note">© 2026 Portfolio. All rights reserved.</p>
      </footer>

      {showBackToTop && (
        <a className="back-to-top" href="#hero" aria-label="ページの先頭へ戻る">
          <span aria-hidden="true">↑</span>
          <span className="back-to-top-label" aria-hidden="true">TOP</span>
        </a>
      )}
    </>
  );
}
