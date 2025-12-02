import { expect, it, describe, beforeAll } from "vitest";
import * as fs from "node:fs/promises";
import path from "path";
import LightDatabase from "../lightDatabase";

const dbPath = "./tests/data";
const tableId = "DiskTestTable";
const testRowIds = ["A", "B", "C"];
const testRows = [
  { income: 11, revenue: 11, something123: 11 },
  { income: 1, revenue: 77 },
  { somethingElse: "anotherRow" },
];

describe("disk write/load integration", () => {
  beforeAll(async () => {
    const db = new LightDatabase(dbPath);
    try {
      await db.deleteTable(tableId);
    } catch (err) {}
    await db.createTable(tableId);
    await db.loadTableInMemory(tableId);

    // add rows
    await db.addRow(testRowIds[0], testRows[0]);
    await db.addRow(testRowIds[1], testRows[1]);
    await db.addRow(testRowIds[2], testRows[2]);

    // persist to disk
    await db.writeTableInMemoryToDisk();
  }, 0);

  it("writes column files and index file to disk", async () => {
    const tableFolder = path.join(dbPath, tableId);

    // expected files (columns that should exist plus _index)
    const expectedColumnFiles = [
      "income.json",
      "revenue.json",
      "something123.json",
      "somethingElse.json",
      "_index.json",
    ];

    for (const fileName of expectedColumnFiles) {
      const filePath = path.join(tableFolder, fileName);
      // fs.access will throw if file does not exist
      await fs.access(filePath);
      const content = await fs.readFile(filePath, "utf-8");
      expect(content).toBeTruthy();
    }
  }, 0);

  it("can initialize a new LightDatabase and load the table from disk", async () => {
    const freshDb = new LightDatabase(dbPath);
    await freshDb.loadTableInMemory(tableId);

    // verify a row was loaded correctly
    const row = await freshDb.getRow(testRowIds[1]);
    expect(row).toStrictEqual(testRows[1]);

    // and all rows count
    const all = freshDb.getAllRows();
    expect(all.length).toBe(3);
  }, 0);
});
