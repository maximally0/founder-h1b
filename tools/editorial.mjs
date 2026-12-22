import {situations} from './situations.mjs'
import {readFileSync} from 'node:fs'
function entries(name){
 const f='content/'+name+'.json'
 return JSON.parse(readFileSync(f,'utf8'))
}
export const definitions=entries('glossary')
export const extras={profession:entries('professions'),compare:entries('comparisons'),scenario:situations}
