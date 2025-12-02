import { promises as fs } from "fs";
import path from "path";

class DiskColumnDeleter {
    static async deleteColumn(tablesPath: string, tableId: string, columnId: string){
        const columnPath = path.join(tablesPath, tableId, columnId);
        await fs.unlink(columnPath);
    }
}

export default DiskColumnDeleter
