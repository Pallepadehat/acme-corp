import { Button } from '@acme-corp/ui/components/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@acme-corp/ui/components/dropdown-menu'
import {
  ComputerIcon,
  Logout01Icon,
  Moon02Icon,
  Sun03Icon,
  TranslateIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useRouter } from '@tanstack/react-router'
import { useTheme } from 'next-themes'
import { useTranslation } from 'react-i18next'
import { LANGUAGES } from '@/i18n/config.ts'
import { authClient } from '@/lib/auth-client.ts'
import { resetSession } from '@/lib/session.ts'

export function AppHeader({ userName }: { userName: string }) {
  const { t, i18n } = useTranslation()
  const { theme, setTheme } = useTheme()
  const router = useRouter()

  async function signOut() {
    await authClient.signOut()
    resetSession()
    await router.navigate({ to: '/login' })
  }

  return (
    <header className="flex items-center justify-between border-b px-4 py-3">
      <span className="font-semibold">{t('app.name')}</span>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" />}>{userName}</DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuRadioGroup
            value={theme ?? 'system'}
            onValueChange={(value) => setTheme(value)}
          >
            <DropdownMenuLabel>{t('settings.theme')}</DropdownMenuLabel>
            <DropdownMenuRadioItem value="light">
              <HugeiconsIcon icon={Sun03Icon} strokeWidth={2} /> {t('settings.light')}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="dark">
              <HugeiconsIcon icon={Moon02Icon} strokeWidth={2} /> {t('settings.dark')}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="system">
              <HugeiconsIcon icon={ComputerIcon} strokeWidth={2} /> {t('settings.system')}
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup
            value={i18n.resolvedLanguage ?? 'en'}
            onValueChange={(code) => void i18n.changeLanguage(code)}
          >
            <DropdownMenuLabel className="flex items-center gap-2">
              <HugeiconsIcon icon={TranslateIcon} strokeWidth={2} className="size-4" />{' '}
              {t('settings.language')}
            </DropdownMenuLabel>
            {LANGUAGES.map((language) => (
              <DropdownMenuRadioItem key={language.code} value={language.code}>
                {language.name}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => void signOut()}>
            <HugeiconsIcon icon={Logout01Icon} strokeWidth={2} /> {t('auth.signOut')}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
