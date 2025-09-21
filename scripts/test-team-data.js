import fs from 'fs'
import path from 'path'

const coreMembers = JSON.parse(fs.readFileSync(path.resolve('./src/about/team/members-core.json'), 'utf-8'))
const emeritiMembers = JSON.parse(fs.readFileSync(path.resolve('./src/about/team/members-emeriti.json'), 'utf-8'))
const partnerMembers = JSON.parse(fs.readFileSync(path.resolve('./src/about/team/members-partner.json'), 'utf-8'))

const allMembers = [...coreMembers, ...emeritiMembers, ...partnerMembers]

const memberNames = allMembers.map(member => member.name)
const duplicateNames = memberNames.filter((name, index) => memberNames.indexOf(name) !== index)

if (duplicateNames.length > 0) {
  console.error('Error: Duplicate team members found:')
  duplicateNames.forEach(name => console.error(`- ${name}`))
  process.exit(1)
} else {
  console.log('Success: No duplicate team members found.')
  process.exit(0)
}
