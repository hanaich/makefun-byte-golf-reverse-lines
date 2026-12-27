import fs from 'fs'
const path = "/input/" + fs.readdirSync("/input")[0]
fs.writeFileSync(path.replace(/in/g, "out"), fs.readFileSync(path, "utf8").replace(/([^\n]+)(\n|$)/g, (match, line) => [...line].reverse().join("") + "\n"))
