import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from '@/components/ui/select'
import type { LanguageCode } from '@/types/language-types'

type LanguageSelecterProps = {
  className?: string
  onValueChange?: (value: LanguageCode) => void
  value?: LanguageCode
}

const flags = {
  en: '🇬🇧',
  ru: '🇷🇺',
  hy: '🇦🇲',
}

const labels = {
  en: 'English',
  ru: 'Russian',
  hy: 'Armenian',
}

export function LanguageSelecter({
  className = '',
  onValueChange,
  value,
}: LanguageSelecterProps) {

  return (
    <div className={className}>
      <Select onValueChange={onValueChange} value={value}>
        <SelectTrigger className="focus-visible:ring-0 focus-visible:shadow-none no-ring w-[180px] cursor-pointer">
          <SelectValue>
            {value ? (
              <span>
                <span className="mr-2">{flags[value]}</span>
                {labels[value]}
              </span>
            ) : (
              'Select language'
            )}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="en" className="cursor-pointer">
              <span className="mr-2">{flags.en}</span>
              English
            </SelectItem>
            <SelectItem value="ru" className="cursor-pointer">
              <span className="mr-2">{flags.ru}</span> Русский
            </SelectItem>
            <SelectItem value="hy" className="cursor-pointer">
              <span className="mr-2">{flags.hy}</span> Հայերեն
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
