import fs from "fs/promises"
import fsn from "fs"
import path from "path"
console.log(fs)

const basePath = "D:\\sigma web development course\\video91";
let files = await fs.readdir("D:\\sigma web development course\\video91")

for (const item of files) {
    let ext = item.split(".")[item.split(".").length - 1];
    if (ext != "json" && ext != "js" && item.split(".").length > 1) {

        if (fsn.existsSync(path.join(basePath, ext))) {
            fs.rename(path.join(basePath, item), path.join(basePath, ext, item))
        }
        else {
            fs.mkdir(ext);
            fs.rename(path.join(basePath, item), path.join(basePath, ext, item))
        }
    }

}