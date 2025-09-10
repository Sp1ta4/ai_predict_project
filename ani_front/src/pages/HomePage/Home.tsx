import { LanguageSelecter } from '@/Components/LanguageSelecter/LanguageSelecter'
import FileUploadComponent from '../../Components/FileUpload/FileUpload'
import styles from './home.module.sass'
import { useState } from 'react'
import i18n from '@/i18n'
import type { LanguageCode } from '@/types/language-types'

const supportedLanguages: LanguageCode[] = ['en', 'ru', 'hy']

const HomePage = () => {
  const currentLang = supportedLanguages.includes(i18n.language as LanguageCode)
    ? (i18n.language as LanguageCode)
    : 'en'
  const [value, setValue] = useState<LanguageCode>(currentLang)

  return (
    <div
      className={`${styles.wrapper} bg-[#f4f4f5] flex justify-center items-center`}
    >
      <FileUploadComponent />
      <LanguageSelecter
        className="absolute bottom-4 right-4"
        value={value}
        onValueChange={(val) => {
          setValue(val)
          i18n.changeLanguage(val)
        }}
      />
    </div>
  )
}

export default HomePage
