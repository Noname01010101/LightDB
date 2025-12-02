import { promises as fs } from "fs";
import path from "path";

class TableDeleter {
    static async deleteTable(tablesPath: string, tableId: string){
        const columnPath = path.join(tablesPath, tableId);
        await fs.rm(columnPath, { recursive: true, force: true });
    }
}

export default TableDeleter
