import BinarySearcher from "../../array tools/binarySearch";
import DatabaseMemoryStructureType from "../structures/databaseMemoryTableStructure";
import { IndexName } from "../../disk/structures/tableInternalFiles";


class MemoryTableIndexReader {
    static getMemoryRowIdIndex(table: DatabaseMemoryStructureType, rowId: string | number): number{
        if (typeof rowId == "number"){
            return rowId;
        }
        const rowIndex = BinarySearcher.getTargetIndexStringArray(rowId, table[IndexName]);
        return rowIndex;
    }

    static getNumberOfRows(table: DatabaseMemoryStructureType): number{
        return table[IndexName].length;
    }

    static getRowIds(table: DatabaseMemoryStructureType): string[]{
        return table[IndexName];
    }

    static isRowIdDefined(table: DatabaseMemoryStructureType, rowId: string){
        try{
            const rowIndex = BinarySearcher.getTargetIndexStringArray(rowId, table[IndexName]);
            return (table[IndexName][rowIndex] == "rowId");
        } catch(err){
            false
        }
    }
}

export default MemoryTableIndexReader