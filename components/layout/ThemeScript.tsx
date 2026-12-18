import { theme } from '@/content/site'

/** Runs before the page paints, so the right theme and accent show with no flash. */
export function ThemeScript() {
  const js = `(function(){try{var d=document.documentElement;var m=localStorage.getItem('sig-theme')||'${theme.defaultMode}';var a=${theme.showAccentSwitcher ? `localStorage.getItem('sig-accent')||` : ''}'${theme.accent}';if(m==='dark')d.classList.add('dark');d.setAttribute('data-accent',a);}catch(e){}})();`
  return <script dangerouslySetInnerHTML={{ __html: js }} />
}
