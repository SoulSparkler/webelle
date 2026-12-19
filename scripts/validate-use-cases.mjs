import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
const dir = resolve('content/use-cases')
const schema = JSON.parse(readFileSync(resolve(dir,'schema.json'),'utf8'))
const errors = []
function check(value, rule, path) {
  if (rule.$ref) return check(value, schema.$defs[rule.$ref.split('/').pop()], path)
  const type = Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value
  const fail = msg => errors.push(path + ': ' + msg)
  if (rule.type && type !== rule.type) return fail('expected ' + rule.type)
  if (rule.enum && !rule.enum.includes(value)) fail('invalid choice')
  if (type === 'object') {
    for (const key of rule.required || []) if (!(key in value)) fail('missing ' + key)
    for (const [k,v] of Object.entries(value)) {
      if (Object.hasOwn(rule.properties || {}, k)) check(v,rule.properties[k],path+'.'+k)
      else if (rule.additionalProperties === false) fail('unexpected '+k)
    }
  }
  if (type === 'array') {
    if (value.length < (rule.minItems ?? 0) || value.length > (rule.maxItems ?? Infinity)) fail('invalid array length')
    if (rule.uniqueItems && new Set(value.map(v=>JSON.stringify(v))).size !== value.length) fail('duplicate items')
    value.forEach((v,i)=>check(v,rule.items,path+'['+i+']'))
  }
  if (type === 'string') {
    if (value.trim().length < (rule.minLength ?? 0) || value.length > (rule.maxLength ?? Infinity)) fail('invalid string length')
    if (rule.pattern && !new RegExp(rule.pattern).test(value)) fail('invalid pattern')
    if (rule.format === 'date' && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0,10)!==value)) fail('invalid date')
    if (rule.format === 'uri') { try { if (!['https:','http:'].includes(new URL(value).protocol)) fail('invalid URL') } catch { fail('invalid URL') } }
  }
  if (type === 'number' && (!Number.isFinite(value) || value < (rule.minimum ?? -Infinity))) fail('invalid number')
}
const files = readdirSync(dir).filter(f=>f.endsWith('.json') && f!=='schema.json')
if (!files.length) errors.push('No use cases')
const slugs = new Set()
for (const f of files) {
  try {
    const data = JSON.parse(readFileSync(resolve(dir,f),'utf8'))
    check(data,schema,f)
    if (data.slug+'.json'!==f || slugs.has(data.slug)) errors.push(f+': invalid or duplicate filename/slug')
    slugs.add(data.slug)
    if (data.updatedAt < data.publishedAt) errors.push(f+': updatedAt precedes publishedAt')
  } catch (e) { errors.push(f+': '+e.message) }
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode=1 }
else console.log('Validated '+files.length+' trilingual use cases.')
