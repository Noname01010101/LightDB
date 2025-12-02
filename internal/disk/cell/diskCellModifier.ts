import ColumnGetter from "../column/diskColumnGetter";
import ColumnModifier from "../column/diskColumnModifier";
import DiskTableIndexReader from "../table/diskTableIndexReader";


class DiskCellModifier {
    static async modifyCellValue(tablesPath: string, tableId: string, columnId: string, rowId: string | number, value: any){
        let column = await ColumnGetter.getColumn(tablesPath, tableId, columnId);
        const rowIndex = await DiskTableIndexReader.getRowIndex(tablesPath, tableId, rowId);
        column[rowIndex] = value;

        await ColumnModifier.setAllColumnContents(tablesPath, tableId, columnId, column);
    }
}

export default DiskCellModifier