import { useState } from 'react'

export default function useAnimatedIcon(staticIcon, animatedIcon) {
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [version, setVersion] = useState(0)

  return {
    src: isHovered || isFocused ? `${animatedIcon}?v=${version}` : staticIcon,
    handlers: {
      onMouseEnter: () => { setIsHovered(true); setVersion(current => current + 1) },
      onMouseLeave: () => setIsHovered(false),
      onFocus: () => { setIsFocused(true); setVersion(current => current + 1) },
      onBlur: event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false)
      },
    },
  }
}
