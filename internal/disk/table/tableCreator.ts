import { promises as fs } from "fs";
import path from "path";
import {IndexFullFileName} from "../structures/tableInternalFiles";
import TableExistenceSeeker from "./tableExistenceSeeker";

class TableCreator {
    static async createTable(tablesPath: string, name: string) {
        const folderPath = path.join(tablesPath, name);
        await fs.mkdir(folderPath, { recursive: true });
        await this.addIndexFile(tablesPath, name);
    }

    static async createEmptyTable(tablesPath: string, name: string) {
        const folderPath = path.join(tablesPath, name);
        await fs.mkdir(folderPath, { recursive: true });
    }

    private static async validateTableExistance(tablesPath: string, name: string){
        const existance = await TableExistenceSeeker.doesTableExist(tablesPath, name);
        if (existance){
            throw new Error("table already exists, creation failed");
        }
    }   

    private static async addIndexFile(tablesPath: string, name: string){
        const filePath = path.join(tablesPath, name, IndexFullFileName);
        await fs.writeFile(filePath, "[]");
    }
}

export default TableCreator
