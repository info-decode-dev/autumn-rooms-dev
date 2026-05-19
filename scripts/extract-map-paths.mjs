import { readFileSync, writeFileSync } from 'fs'
import { feature } from 'topojson-client'
import { geoPath, geoMercator, geoCentroid } from 'd3-geo'

const ISO_TO_COUNTRY = {
  826: 'uk',
  36: 'au',
  124: 'ca',
  702: 'sg',
}

const topo = JSON.parse(readFileSync('temp-atlas.json', 'utf8'))
const topo50 = JSON.parse(readFileSync('temp-atlas-50m.json', 'utf8'))
const collection = feature(topo, topo.objects.countries)
const collection50 = feature(topo50, topo50.objects.countries)
const width = 200
const height = 200
const padding = 12

const maps = {}

function addFeature(f, key) {
  if (!key || maps[key]) return

  const centroid = geoCentroid(f)
  const projection = geoMercator().fitExtent(
    [
      [padding, padding],
      [width - padding, height - padding],
    ],
    f,
  )

  const pathGen = geoPath(projection)
  const d = pathGen(f)
  if (!d) return

  maps[key] = {
    viewBox: `0 0 ${width} ${height}`,
    paths: [d],
    centroid,
  }
}

for (const f of collection.features) {
  const key = ISO_TO_COUNTRY[Number(f.id)]
  addFeature(f, key)
}

for (const f of collection50.features) {
  const key = ISO_TO_COUNTRY[Number(f.id)]
  addFeature(f, key)
}

// Globe for "all"
maps.all = {
  viewBox: '0 0 200 200',
  paths: [
    'M100 28a72 72 0 1 1 0 144a72 72 0 1 1 0-144z',
    'M28 100h144',
    'M100 28v144',
    'M42 58c38-22 78-22 116 0',
    'M42 142c38 22 78 22 116 0',
    'M58 42c-22 38-22 78 0 116',
    'M142 42c22 38 22 78 0 116',
  ],
}

const out = `export type CountryMapDef = {
  viewBox: string
  paths: string[]
}

export type CountryMapKey = 'all' | 'uk' | 'au' | 'ca' | 'sg'

export const countryMapDefs: Record<CountryMapKey, CountryMapDef> = ${JSON.stringify(
  Object.fromEntries(
    ['all', 'uk', 'au', 'ca', 'sg'].map((k) => [
      k,
      { viewBox: maps[k]?.viewBox ?? '0 0 200 200', paths: maps[k]?.paths ?? [] },
    ]),
  ),
  null,
  2,
)}
`

writeFileSync('src/data/countryMapPaths.ts', out)
console.log('Wrote', Object.keys(maps))
