import fs from "fs"
const file = "/input/" + fs.readdirSync("/input")[0]
fs.writeFileSync(file.replace(/in/g, "out"), fs.readFileSync(file, "utf8").replace(/([^\n]+)(\n|$)/g, (match, line) => [...line].reverse().join("") + "\n"))
