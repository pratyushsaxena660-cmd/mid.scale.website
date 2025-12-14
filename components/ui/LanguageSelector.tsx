'use client'

import React from 'react'
import { Dropdown } from './Dropdown'

const languages = [
  { value: 'en', label: 'English', icon: '🇺🇸' },
  { value: 'es', label: 'Español', icon: '🇪🇸' },
  { value: 'fr', label: 'Français', icon: '🇫🇷' },
  { value: 'de', label: 'Deutsch', icon: '🇩🇪' },
  { value: 'it', label: 'Italiano', icon: '🇮🇹' },
  { value: 'ja', label: '日本語', icon: '🇯🇵' },
  { value: 'zh', label: '中文', icon: '🇨🇳' },
]

interface LanguageSelectorProps {
  value?: string
  onChange?: (value: string) => void
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  value = 'en',
  onChange,
}) => {
  const options = languages.map(lang => ({
    value: lang.value,
    label: `${lang.icon} ${lang.label}`,
    icon: <span>{lang.icon}</span>,
  }))
  
  return (
    <Dropdown
      options={options}
      value={value}
      onChange={onChange}
      placeholder="Select language"
    />
  )
}

