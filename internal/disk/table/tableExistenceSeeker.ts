import { promises as fs } from "fs";

import path from "path";

class TableExistenceSeeker {
  static async doesTableExist(
    tablesPath: string,
    tableId: string
  ): Promise<boolean> {
    try {
      const stat = await fs.stat(path.join(tablesPath, tableId));
      if (stat.isDirectory()) {
        return true;
      } else {
        return false;
      }
    } catch (err) {
      return false;
    }
  }
}

export default TableExistenceSeeker;
