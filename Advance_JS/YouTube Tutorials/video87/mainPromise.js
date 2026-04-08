import { writeFile } from "fs"
import fs from "fs/promises"

let a = await fs.readFile("a.txt")

console.log(a.toString())

let b= await fs.writeFile("a3.txt", "\n\n\n\nThis is amazing promise")

console.log(b)

await fs.appendFile("a3.txt", "Hello")


