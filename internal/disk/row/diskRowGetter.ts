import TableColumnsInfo from "../column/diskColumnsInfo";
import CellGetter from "../cell/diskCellGetter";

export class DiskRowGetter {
  static async getRow(
    tablesPath: string,
    tableId: string,
    rowId: string | number
  ): Promise<any> {
    const columnsToGet = await TableColumnsInfo.getColumnIds(
      tablesPath,
      tableId
    );

    let row: Record<string, any> = {};
    for (const columnId of columnsToGet) {
      const cell = await this.tryGetCellValue(
        tablesPath,
        tableId,
        columnId,
        rowId
      );
      row[columnId] = cell;
    }
    return row;
  }

  private static async tryGetCellValue(
    tablesPath: string,
    tableId: string,
    column: string,
    rowId: string | number
  ): Promise<any> {
    try {
      const cell = await CellGetter.getCellValue(
        tablesPath,
        tableId,
        column,
        rowId
      );
      return cell;
    } catch (err) {
      return null;
    }
  }
}

export default DiskRowGetter;
