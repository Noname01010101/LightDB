import { promises as fs } from "fs";
import path from "path";
import ColumnStructure from "../structures/columnStructure.type";
import { InternalFilesExtension } from "../structures/tableInternalFiles";

class DiskColumnModifier {
    static async setAllColumnContents(tablesPath: string, tableId: string, columnId: string, contents: ColumnStructure){
        const columnPath = path.join(tablesPath, tableId, columnId + InternalFilesExtension);
        await this.writeColumnFile(columnPath, contents);
    }

    private static async writeColumnFile(columnPath: string, data: ColumnStructure){
        const stringifiedData = JSON.stringify(data);
        await fs.writeFile(columnPath, stringifiedData);
    }
}

export default DiskColumnModifier
