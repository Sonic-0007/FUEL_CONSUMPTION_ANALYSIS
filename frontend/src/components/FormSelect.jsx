import React from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

function FormSelect({ value, onValueChange, placeholder, options, className }) {
  return (
    <Select value={value || ''} onValueChange={onValueChange}>
      <SelectTrigger className={className || "w-full"} style={{ 
        backgroundColor: 'hsl(var(--background))',
        color: 'hsl(var(--foreground))'
      }}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => {
          const itemValue = typeof option === 'string' ? option : option.value
          const itemLabel = typeof option === 'string' ? option : option.label
          return (
            <SelectItem key={itemValue} value={itemValue}>
              {itemLabel}
            </SelectItem>
          )
        })}
      </SelectContent>
    </Select>
  )
}

export default FormSelect

