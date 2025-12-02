import { expect, it, describe, beforeAll } from "vitest";
import LightDatabase from "../lightDatabase";

const dbInstance = new LightDatabase("./tests/data");
const tableId = "TestTable";

const testRowIds = ["A", "B", "C"];

const testRows = [
  {
    income: 11,
    revenue: 11,
    something123: 11,
  },
  {
    income: 1,
    revenue: 77,
  },
  {
    somethingElse: "anotherRow",
  },
];
describe(`database core tests`, () => {
  beforeAll(async () => {
    try {
      await dbInstance.deleteTable(tableId);
    } catch (err) {}
    await dbInstance.createTable(tableId);
    await dbInstance.loadTableInMemory(tableId);
  }, 0);

  it("add rows with the new columns", async () => {
    await dbInstance.addRow(testRowIds[0], testRows[0]);
    await dbInstance.addRow(testRowIds[1], testRows[1]);
    await dbInstance.addRow(testRowIds[2], testRows[2]);

    const testRow = await dbInstance.getRow(testRowIds[1]);
    let expected = testRows[1];
    expect(testRow).toStrictEqual(expected);
  }, 0);

  it("modify existing rows", async () => {
    const newValue = "modified value";
    await dbInstance.modifyRow(testRowIds[0], { income: newValue });
    const expectedModifiedValue = await dbInstance.getCellValue(
      "income",
      testRowIds[0]
    );

    expect(expectedModifiedValue).toBe(newValue);
  }, 0);

  it("get row", async () => {
    const testRow = await dbInstance.getRow(testRowIds[1]);
    let expected = testRows[1];
    expect(testRow).toStrictEqual(expected);
  }, 0);

  it("modify cell", async () => {
    const newCellValue = "new cell value";
    await dbInstance.modifyCell("somethingElse", testRowIds[0], newCellValue);

    const cell = await dbInstance.getCellValue("somethingElse", testRowIds[0]);
    expect(cell).toStrictEqual(newCellValue);
  }, 0);

  it("table existance seeker", async () => {
    const exists = await dbInstance.doesTableExist(tableId);
    expect(exists).toBe(true);

    const falseExists = await dbInstance.doesTableExist("someFalseTable");
    expect(falseExists).toBe(false);
  }, 0);

});
