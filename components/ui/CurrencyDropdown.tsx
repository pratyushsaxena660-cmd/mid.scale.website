'use client'

import React from 'react'
import { Dropdown } from './Dropdown'

const currencies = [
  { value: 'USD', label: 'USD ($)' },
  { value: 'EUR', label: 'EUR (€)' },
  { value: 'GBP', label: 'GBP (£)' },
  { value: 'JPY', label: 'JPY (¥)' },
  { value: 'CAD', label: 'CAD (C$)' },
]

interface CurrencyDropdownProps {
  value?: string
  onChange?: (value: string) => void
}

export const CurrencyDropdown: React.FC<CurrencyDropdownProps> = ({
  value = 'USD',
  onChange,
}) => {
  return (
    <Dropdown
      options={currencies}
      value={value}
      onChange={onChange}
      placeholder="Select currency"
    />
  )
}

