import { promises as fs } from "fs";
import path from "path";
import ColumnStructure from "../structures/columnStructure.type";
import { InternalFilesExtension } from "../structures/tableInternalFiles";

class DiskColumnGetter {
    static async getColumn(tablesPath: string, tableId: string, columnId: string): Promise<ColumnStructure> {
        const columnPath = path.join(tablesPath, tableId, columnId + InternalFilesExtension);
        const fileBuffer = await fs.readFile(columnPath, "utf-8");
        const data: ColumnStructure = JSON.parse(fileBuffer) as ColumnStructure;
        return data;
    }
}

export default DiskColumnGetter
