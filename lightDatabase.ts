import * as fs from "node:fs/promises";

import TableCreator from "./internal/disk/table/tableCreator";
import TableDeleter from "./internal/disk/table/tableDeleter";
import TableExistenceSeeker from "./internal/disk/table/tableExistenceSeeker";
import DiskTableIndexReader from "./internal/disk/table/diskTableIndexReader";

import DiskColumnsInfo from "./internal/disk/column/diskColumnsInfo";
import DiskColumnGetter from "./internal/disk/column/diskColumnGetter";

import path from "path";
import {
  IndexFullFileName,
  IndexName,
  InternalFilesExtension,
} from "./internal/disk/structures/tableInternalFiles";
import DatabaseMemoryStructureType from "./internal/memory/structures/databaseMemoryTableStructure";
import MemoryTableIndexReader from "./internal/memory/table/memoryTableIndexReader";
import MemoryRowAdder from "./internal/memory/row/memoryRowAdder";
import MemoryRowModifier from "./internal/memory/row/memoryRowModifier";
import { Row, AllRowsReturnElement } from "./defaultTypes";

class LightDatabase {
  private loadedTable: DatabaseMemoryStructureType | undefined;
  private tableId: string = "";

  constructor(private localDatabasePath: string) {
    localDatabasePath = path.resolve(localDatabasePath);
  }

  // Table module
  async createTable(tableId: string) {
    await TableCreator.createTable(this.localDatabasePath, tableId);
  }

  async deleteTable(tableId: string) {
    await TableDeleter.deleteTable(this.localDatabasePath, tableId);
    this.loadedTable = {};
  }

  async doesTableExist(tableId: string) {
    return await TableExistenceSeeker.doesTableExist(
      this.localDatabasePath,
      tableId
    );
  }

  getRowIds() {
    if (this.loadedTable != undefined) {
      return MemoryTableIndexReader.getRowIds(this.loadedTable);
    } else {
      throw this.getUnloadedTableError();
    }
  }

  private getUnloadedTableError() {
    return new Error(
      "Table must be loaded before being used!\n Use the function `loadTableInMemory` or `loadEmptyTableInMemory` to do so"
    );
  }

  getNumberOfRows() {
    if (this.loadedTable != undefined) {
      return MemoryTableIndexReader.getNumberOfRows(this.loadedTable);
    } else {
      throw this.getUnloadedTableError();
    }
  }

  isRowIdDefined(rowId: string) {
    if (this.loadedTable != undefined) {
      return MemoryTableIndexReader.isRowIdDefined(this.loadedTable, rowId);
    } else {
      throw this.getUnloadedTableError();
    }
  }

  // Row module
  addRow(rowId: string, row: Row) {
    if (this.loadedTable != undefined) {
      const adder = new MemoryRowAdder(this.loadedTable);
      this.loadedTable = adder.getTableWithAddedRow(rowId, row);
    } else {
      throw this.getUnloadedTableError();
    }
  }

  modifyRow(rowId: string | number, row: Row) {
    if (this.loadedTable != undefined) {
      this.loadedTable = MemoryRowModifier.getModifiedTable(
        this.loadedTable,
        rowId,
        row
      );
    } else {
      throw this.getUnloadedTableError();
    }
  }

  getRow(rowId: string | number): Record<string, any> {
    if (this.loadedTable != undefined) {
      const rowIndex = MemoryTableIndexReader.getMemoryRowIdIndex(
        this.loadedTable,
        rowId
      );
      let rawRow: Record<string, any> = {};
      for (const columnName in this.loadedTable) {
        if (columnName == IndexName) continue;
        const value = this.loadedTable[columnName][rowIndex];
        if (value !== null && value !== undefined) {
          rawRow[columnName] = value;
        }
      }
      return rawRow;
    } else {
      throw this.getUnloadedTableError();
    }
  }

  getAllRows(): AllRowsReturnElement[] {
    if (this.loadedTable != undefined) {
      const n_rows = this.loadedTable[IndexName].length;
      const rowIds = this.loadedTable[IndexName];
      let result: AllRowsReturnElement[] = [];
      for (let i = 0; i < n_rows; i++) {
        const response = this.getRow(i);
        const id = rowIds[i];
        const rowElement: AllRowsReturnElement = {
          rowId: id,
          ...response,
        };
        result.push(rowElement);
      }
      return result;
    } else {
      throw this.getUnloadedTableError();
    }
  }

  // Cell module

  modifyCell(columnId: string, rowId: string | number, value: any) {
    if (this.loadedTable != undefined) {
      const rowIndex = MemoryTableIndexReader.getMemoryRowIdIndex(
        this.loadedTable,
        rowId
      );
      this.loadedTable[columnId][rowIndex] = value;
    } else {
      throw this.getUnloadedTableError();
    }
  }

  getCellValue(column: string, rowId: string | number) {
    if (this.loadedTable != undefined) {
      const rowIndex = MemoryTableIndexReader.getMemoryRowIdIndex(
        this.loadedTable,
        rowId
      );
      return this.loadedTable[column][rowIndex];
    } else {
      throw this.getUnloadedTableError();
    }
  }

  async loadTableInMemory(tableId: string) {
    this.tableId = tableId;
    const tableExists = await TableExistenceSeeker.doesTableExist(
      this.localDatabasePath,
      tableId
    );
    if (!tableExists) {
      this.loadEmptyTableInMemory();
    }

    const allColumns: DatabaseMemoryStructureType =
      {} as DatabaseMemoryStructureType;
    const allColumnIds = await DiskColumnsInfo.getColumnIds(
      this.localDatabasePath,
      tableId
    );
    for (const columnId of allColumnIds) {
      const column = await DiskColumnGetter.getColumn(
        this.localDatabasePath,
        tableId,
        columnId
      );
      allColumns[columnId] = column;
    }

    const allRowIds = await DiskTableIndexReader.getIndexColumn(
      this.localDatabasePath,
      tableId
    );
    allColumns[IndexName] = allRowIds;

    this.loadedTable = allColumns;
  }

  loadEmptyTableInMemory() {
    this.loadedTable = {
      [IndexName]: [],
    };
  }

  async writeTableInMemoryToDisk() {
    await TableDeleter.deleteTable(this.localDatabasePath, this.tableId);
    await TableCreator.createEmptyTable(this.localDatabasePath, this.tableId);
    for (const columnName in this.loadedTable) {
      if (columnName === IndexName) continue;
      const stringifiedColumn = JSON.stringify(this.loadedTable[columnName]);
      const filePath = path.join(
        this.localDatabasePath,
        this.tableId,
        columnName + ".json"
      );
      await fs.writeFile(filePath, stringifiedColumn, "utf-8");
    }
    const indexPath = path.join(
      this.localDatabasePath,
      this.tableId,
      IndexFullFileName
    );
    if (this.loadedTable != undefined) {
      const stringifiedIndex = JSON.stringify(this.loadedTable[IndexName]);

      await fs.writeFile(indexPath, stringifiedIndex, "utf-8");
    } else {
      throw this.getUnloadedTableError();
    }
  }
}

export default LightDatabase;
