import { Row } from "../../../defaultTypes"
import MemoryTableIndex from "../table/memoryTableIndexReader";
import DatabaseMemoryStructureType from "../structures/databaseMemoryTableStructure";
import { IndexName } from "../../disk/structures/tableInternalFiles";
import BinarySearcher from "../../array tools/binarySearch";

class MemoryRowModifier {
  static getModifiedTable(
    table: DatabaseMemoryStructureType,
    rowId: string | number,
    row: Row
  ) {
    this.validateRowExistance(table, rowId);
    const rowIndex = MemoryTableIndex.getMemoryRowIdIndex(table, rowId);
    let modifiedTable = table;
    for (const columnName in table) {
      if (columnName === IndexName) continue;
      if (row[columnName] != undefined) {
        modifiedTable[columnName][rowIndex] = row[columnName];
      } else {
        modifiedTable[columnName][rowIndex] = null;
      }
    }
    return modifiedTable;
  }

  private static validateRowExistance(
    table: DatabaseMemoryStructureType,
    rowId: string | number
  ) {
    const indexColumn = table[IndexName];
    if (typeof rowId == "string") {
      try {
        BinarySearcher.getTargetIndexStringArray(rowId, table[IndexName]);
        return;
      } catch (err) {}
    } else {
      if (rowId < indexColumn.length) {
        return;
      }
    }
    throw new Error("rowId does not exist, must be created first.");
  }
}

export default MemoryRowModifier;
