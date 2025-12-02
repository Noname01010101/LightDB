import { promises as fs } from "fs";
import path from "path";
import TableColumnStructure from "../structures/columnStructure.type";
import DiskTableIndexReader from "../table/diskTableIndexReader";

export class DiskCellGetter {
    static async getCellValue(tablesPath: string, tableId: string, column: string, rowId: string | number): Promise<any>{
        const tableColumn = await this.getReadTableColumn(tablesPath, tableId, column);
        const cellIndex = await this.getCellIndex(tablesPath, tableId, rowId);
        return tableColumn[cellIndex];
    }

    private static async getCellIndex(tablesPath: string, tableId: string, rowId: string | number): Promise<number>{
        try {
            if (typeof rowId == "number"){
                return rowId;
            }
            return await DiskTableIndexReader.getRowIndex(tablesPath, tableId, rowId);
        } catch (err){
            throw new Error("Error finding the index of the cell in the table\'s column. possibly undefined");
        }
    }

    private static async getReadTableColumn(folderPath: string, tableId: string,columnId: string): Promise<TableColumnStructure> {
        const columnFilePath = path.join(folderPath, tableId, `${columnId}.json`);
        const buffer = await fs.readFile(columnFilePath, "utf-8");
        return JSON.parse(buffer) as TableColumnStructure;
    }
}

export default DiskCellGetter
