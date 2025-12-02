import { promises as fs } from "fs";
import path from "path";
import { IndexFullFileName } from "../structures/tableInternalFiles";

class DiskColumnCreator {
    static async createColumn(tablesPath: string, tableId: string, columnId: string) {
        const filePath = path.join(tablesPath, tableId, columnId + ".json");
        const indexPath = path.join(tablesPath, tableId, IndexFullFileName);
        const indexBuffer = await fs.readFile(indexPath, "utf-8");
        const idnexColumn = JSON.parse(indexBuffer) as string[];
        const indexLength = idnexColumn.length;
        const newColumn = new Array(indexLength).fill(null);

        await fs.writeFile(filePath, JSON.stringify(newColumn));
    }
}

export default DiskColumnCreator
