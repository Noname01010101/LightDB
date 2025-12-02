class ArrayOrganizer {
  static sortStringArray(array: string[]): string[] {
    const newArray = [...array];
    return newArray.sort();
  }

  static sortObjectArrayWithStringParam<T>(array: T[], param: keyof T): T[] {
    const newArray = [...array];
    return newArray.sort((a, b) =>
      String((a as any)[param]).localeCompare(String((b as any)[param]))
    );
  }

  static getNumberExtractedArray<T>(data: T[], param: keyof T): any[] {
    const newData = data;
    return newData.map((item) => (item as any)[param]);
  }

  static getArrayWithInsertedElement<T>(
    element: T,
    array: T[],
    index: number
  ): T[] {
    const newArray = [...array];
    newArray.splice(index, 0, element);
    return newArray;
  }
}
export default ArrayOrganizer;
