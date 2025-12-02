import { promises as fs } from "fs";
import path from "path";
import ColumnStructure from "../structures/columnStructure.type";
import ColumnGetter from "../column/diskColumnGetter";
import ArrayOrganizer from "../../array tools/organizer";
import DiskTableIndexReader from "../table/diskTableIndexReader";
import { InternalFilesExtension } from "../structures/tableInternalFiles";

class DiskCellAdder {
  static async addCell(
    tablesPath: string,
    tableId: string,
    columnId: string,
    rowId: string,
    value: any
  ) {
    let column = await ColumnGetter.getColumn(tablesPath, tableId, columnId);
    const rowIndex = await DiskTableIndexReader.getRowIndex(
      tablesPath,
      tableId,
      rowId
    );
    // insert `value` into the column at `rowIndex`
    column = ArrayOrganizer.getArrayWithInsertedElement(
      value,
      column,
      rowIndex
    );

    const columnPath = path.join(
      tablesPath,
      tableId,
      columnId + InternalFilesExtension
    );
    await this.writeColumnFile(columnPath, column);
  }

  private static async writeColumnFile(
    columnPath: string,
    data: ColumnStructure
  ) {
    const stringifiedData = JSON.stringify(data);
    await fs.writeFile(columnPath, stringifiedData);
  }
}

export default DiskCellAdder;
