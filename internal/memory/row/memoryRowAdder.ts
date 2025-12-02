import path from "path";
import { IndexFullFileName, IndexName, InternalFileCharacter } from "../../disk/structures/tableInternalFiles";
import { Row } from "../../../defaultTypes"
import DatabaseMemoryStructureType from "../structures/databaseMemoryTableStructure";
import BinarySearcher from "../../array tools/binarySearch";
import ArrayOrganizer from "../../array tools/organizer";
import MemoryRowModifier from "./memoryRowModifier";

class MemoryRowAdder {
    constructor(private table: DatabaseMemoryStructureType){
    }

    getTableWithAddedRow(rowId: string, row: Row): DatabaseMemoryStructureType{
        this.validateRowIdExistance(rowId);
        this.addRowIdToIndex(rowId);
        this.addNewCellToEveryColumn(rowId);
        this.createAllUnknownColumns(row);
        this.table = MemoryRowModifier.getModifiedTable(this.table, rowId, row);
        
        return this.table;
    }

    private validateRowIdExistance(rowId: string){
        const indexColumn = this.table[IndexName]
        for (const key of indexColumn){
            if (key == rowId){
                throw new Error("row id already exists: row existance validation failed");
            }
        }
    }

    private addRowIdToIndex(rowId: string){
        this.table[IndexName].push(rowId);
        this.table[IndexName] = this.table[IndexName].sort((a, b) => a.localeCompare(b));
    }

    private createAllUnknownColumns(row: Row){
        for (const columnId in row){
            let columExists = (this.table[columnId] != undefined);
            if (!columExists){
                this.table[columnId] = this.getUnknownColumn();
            }
        }
    }

    private getUnknownColumn(): any[]{
        let unknownColumn = [];
        for (const id of this.table[IndexName]){
            unknownColumn.push(null);
        }
        return unknownColumn;
    }

    private async addNewCellToEveryColumn(rowId: string){
        const rowIndex = this.getMemoryRowIdIndex(rowId);
        for (const columnId in this.table){
            if (columnId === IndexName) continue
            this.table[columnId] = ArrayOrganizer.getArrayWithInsertedElement(null, this.table[columnId], rowIndex);
        }
    }

    private getMemoryRowIdIndex(rowId: string | number): number{
        if (typeof rowId == "number"){
            return rowId;
        }
        const rowIndex = BinarySearcher.getTargetIndexStringArray(rowId, this.table[IndexName]);
        return rowIndex;
    }
}

export default MemoryRowAdder
