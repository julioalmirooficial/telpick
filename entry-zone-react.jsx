import React, { useEffect, useRef } from 'react'
import TelpickZone from './src/telpick-zone.js'
import './src/telpick.css'

export function TelpickZoneReact({
  timezone = null,
  onChange,
  styleOverrides,
  baseFlagUrl = '',
  locale = 'es',
  groupByContinent = true,
  include = null
}) {
  const ref = useRef()
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange
  const styleKey = JSON.stringify(styleOverrides)
  const includeKey = JSON.stringify(include)

  useEffect(() => {
    if (!ref.current) return
    const instance = new TelpickZone({
      timezone,
      onChange: zone => onChangeRef.current?.(zone),
      styleOverrides,
      baseFlagUrl,
      locale,
      groupByContinent,
      include
    })
    instance.init(ref.current)
    return () => instance.destroy()
  }, [timezone, styleKey, baseFlagUrl, locale, groupByContinent, includeKey])

  return <div ref={ref}></div>
}
