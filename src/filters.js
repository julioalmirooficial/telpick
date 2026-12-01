const CONTINENT_ALIASES = {
  america: 'america',
  americas: 'america',
  europa: 'europe',
  europe: 'europe',
  asia: 'asia',
  africa: 'africa',
  oceania: 'oceania',
  antartida: 'antarctica',
  antarctica: 'antarctica',
  artico: 'arctic',
  arctic: 'arctic',
  atlantico: 'atlantic',
  atlantic: 'atlantic',
  indico: 'indian',
  indian: 'indian'
}

export function normalize(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

function parseInclude(include) {
  const list = Array.isArray(include) ? include : String(include || '').split(',')
  const keys = new Set()
  list.forEach(item => {
    const key = normalize(item).trim()
    if (key) keys.add(CONTINENT_ALIASES[key] || key)
  })
  return keys
}

export function applyInclude(items, include, getKeys) {
  const keys = parseInclude(include)
  if (!keys.size) return items
  const filtered = items.filter(item => getKeys(item).some(key => keys.has(normalize(key))))
  if (filtered.length) return filtered
  console.warn(`[telpick] "include" (${include}) did not match any option. Showing all options.`)
  return items
}
