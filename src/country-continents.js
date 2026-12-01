const CONTINENT_COUNTRIES = {
  america: 'AG AR BS BB BZ BO BR CA CL CO CR CU DM EC SV US GD GT GY HT HN JM MX NI PA PY PE DO KN VC LC SR TT UY VE',
  europe: 'AL DE AD AT BY BE BA BG HR DK ES EE FI FR GR HU IE IS IT LV LT LU MT MC NO NL PL PT GB CZ RO RU SE CH UA',
  asia: 'AF SA BD CN KR PH IN ID IQ IL JP MY PK SG TH VN',
  africa: 'EG KE NG ZA',
  oceania: 'AU NZ'
}

export default Object.fromEntries(
  Object.entries(CONTINENT_COUNTRIES).flatMap(([continent, codes]) =>
    codes.split(' ').map(code => [code, continent])
  )
)
