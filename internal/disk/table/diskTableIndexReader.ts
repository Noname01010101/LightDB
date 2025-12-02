import path from "path";
import { IndexFullFileName } from "../structures/tableInternalFiles";
import { promises as fs } from "fs";
import BinarySearcher from "../../array tools/binarySearch";

class DiskTableIndexReader {
  static async getRowIndex(
    tablesPath: string,
    tableId: string,
    rowId: string | number
  ) {
    if (typeof rowId == "number") {
      return rowId;
    }
    const indexColumn = await this.getIndexColumn(tablesPath, tableId);
    const rowIndex = BinarySearcher.getTargetIndexStringArray(
      rowId,
      indexColumn
    );
    return rowIndex;
  }

  static async isRowIdDefined(
    tablesPath: string,
    tableId: string,
    rowId: string
  ): Promise<boolean> {
    const indexColumn = await this.getIndexColumn(tablesPath, tableId);
    for (const id of indexColumn) {
      if (id == rowId) {
        return true;
      }
    }
    return false;
  }

  static async getIndexColumn(tablesPath: string, tableId: string) {
    const indexPath = path.join(tablesPath, tableId, IndexFullFileName);
    const indexBuffer = await fs.readFile(indexPath, "utf-8");
    const indexColumn = JSON.parse(indexBuffer) as string[];
    return indexColumn;
  }

  static async getIndexColumnLength(tablesPath: string, tableId: string) {
    const indexColumn = await this.getIndexColumn(tablesPath, tableId);
    return indexColumn.length;
  }
}

export default DiskTableIndexReader;
