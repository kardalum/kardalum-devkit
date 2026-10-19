import { Panel, usePluginScreen } from '@kardalum/plugin-sdk'

export function SectionView() {
  // t reads this plugin's own locales/<language>.json in the admin's
  // language and falls back to locales/en.json. Add locales/de.json (and
  // so on) with the same keys to translate this screen.
  const { t } = usePluginScreen()
  return (
    // Panel comes from @kardalum/plugin-sdk: its styling ships already
    // compiled into the admin, so there's no Tailwind build to set up on
    // your side.
    <Panel className="flex flex-col gap-2 p-4">
      <p>{t('section.intro')}</p>
      {/* For markup Panel doesn't cover, read the design tokens' runtime
          CSS variables directly instead of inventing new class names. The
          admin defines them at the document root, so they're already in
          scope here and repaint automatically when the active theme
          (built-in or third-party) changes, nothing extra to install.
          Logical properties (paddingInlineStart, not paddingLeft) keep
          this correct under RTL locales too. */}
      <p
        style={{
          color: 'var(--color-text-tertiary)',
          fontSize: 'var(--font-size-xs)',
          paddingInlineStart: 'var(--spacing-2)',
        }}
      >
        {t('section.themeNote')}
      </p>
    </Panel>
  )
}
