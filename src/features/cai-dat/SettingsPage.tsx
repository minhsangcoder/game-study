// Cài đặt: ngôn ngữ và giao diện sáng tối.
import { setLang, useProgress } from '../../lib/progress';
import { useT } from '../../lib/text';
import { useTheme } from '../../lib/theme';

const THEMES = [['system', ['Theo máy', 'System']], ['light', ['Sáng', 'Light']], ['dark', ['Tối', 'Dark']]] as const;

export default function SettingsPage() {
  const { lang } = useProgress(), t = useT();
  const [theme, setTheme] = useTheme();
  return (
    <div className="page">
      <h1>{t(['Cài đặt', 'Settings'])}</h1>
      <section className="card stack">
        <h2>{t(['Ngôn ngữ', 'Language'])}</h2>
        <div className="seg"><button aria-pressed={lang === 'vi'} onClick={() => setLang('vi')}>Tiếng Việt</button><button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>English</button></div>
        <p className="small muted">{t(['Môn Game Design có đủ hai thứ tiếng. Các môn khác hiện chỉ có tiếng Việt.', 'Game Design is available in both languages. Other subjects are in Vietnamese only for now.'])}</p>
      </section>
      <section className="card stack">
        <h2>{t(['Giao diện', 'Appearance'])}</h2>
        <div className="seg">{THEMES.map(([v, label]) => <button key={v} aria-pressed={theme === v} onClick={() => setTheme(v)}>{t(label)}</button>)}</div>
      </section>
    </div>
  );
}
