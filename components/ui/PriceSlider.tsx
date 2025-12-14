'use client'

import React, { useState } from 'react'

interface PriceSliderProps {
  min?: number
  max?: number
  onChange?: (min: number, max: number) => void
}

export const PriceSlider: React.FC<PriceSliderProps> = ({
  min = 0,
  max = 1000,
  onChange,
}) => {
  const [minValue, setMinValue] = useState(min)
  const [maxValue, setMaxValue] = useState(max)
  
  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), maxValue - 1)
    setMinValue(value)
    onChange?.(value, maxValue)
  }
  
  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), minValue + 1)
    setMaxValue(value)
    onChange?.(minValue, value)
  }
  
  return (
    <div className="w-full">
      <div className="flex justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-ui-grey">Min:</span>
          <span className="font-semibold text-primary">${minValue}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-ui-grey">Max:</span>
          <span className="font-semibold text-primary">${maxValue}</span>
        </div>
      </div>
      
      <div className="relative h-2">
        <div className="absolute w-full h-2 bg-ui-grey rounded-full" />
        <div
          className="absolute h-2 bg-secondary rounded-full"
          style={{
            left: `${(minValue / max) * 100}%`,
            width: `${((maxValue - minValue) / max) * 100}%`,
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={minValue}
          onChange={handleMinChange}
          className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer z-10 slider"
        />
        <input
          type="range"
          min={min}
          max={max}
          value={maxValue}
          onChange={handleMaxChange}
          className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer z-10 slider"
        />
      </div>
    </div>
  )
}

