import { promises as fs } from "fs";
import path from "path";
import { InternalFileCharacter } from "../structures/tableInternalFiles";


class DiskColumnsInfo {
    static async getColumnIds(tablesPath: string, tableId: string): Promise<string[]>{
        const tablePath = path.join(tablesPath, tableId);
        const entries = await fs.readdir(tablePath, { withFileTypes: false });

        return entries
        .filter(name => !name.startsWith(InternalFileCharacter))
        .map(name => path.parse(name).name);
    }

    static async doesColumnExist(tablesPath: string, tableId: string, columnId: string){
        const allColumns = await this.getColumnIds(tablesPath, tableId);
        for (const key of allColumns){
            if (key == columnId){
                return true
            }
        }
        return false;
    }
}

export default DiskColumnsInfo
