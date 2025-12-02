class BinarySearcher {
  static getTargetIndexObjArray<T extends Object>(
    target: string,
    data: T[],
    param: keyof T
  ): number {
    let left = 0;
    let right = data.length - 1;
    let mid_index = this.getBinaryMidIndex(left, right);

    while (left <= right) {
      let mid_str = String(data[mid_index][param]);

      if (mid_str == target) {
        return mid_index;
      } else {
        if (mid_str < target) {
          left = mid_index + 1;
        } else {
          right = mid_index - 1;
        }
      }
      mid_index = this.getBinaryMidIndex(left, right);
    }
    throw new Error(
      `Index of target \"${target}\" not found. param: \"${String(param)}\"`
    );
  }

  static getTargetIndexStringArray(target: string, data: string[]): number {
    const normalizedTarget = target.toLowerCase();
    const normalizedData = data.map((s) => s.toLowerCase()).sort();
    let left = 0;
    let right = normalizedData.length - 1;
    let mid_index = this.getBinaryMidIndex(left, right);

    while (left <= right) {
      let mid_str = String(normalizedData[mid_index]);
      if (mid_str == normalizedTarget) {
        return mid_index;
      } else {
        if (mid_str < normalizedTarget) {
          left = mid_index + 1;
        } else {
          right = mid_index - 1;
        }
      }
      mid_index = this.getBinaryMidIndex(left, right);
    }
    throw new Error(`Index of target \"${target}\" not found.`);
  }

  static getDesiredAlphabeticalIndex<T = string>(
    target: string,
    data: T[],
    param?: keyof T
  ): number {
    let left = 0;
    let right = data.length;
    let mid_index = this.getBinaryMidIndex(left, right);
    while (left < right) {
      let mid_val: any = data[mid_index];
      if (param !== undefined) {
        mid_val = (data[mid_index] as any)[param];
      }
      const mid_str = String(mid_val).toLowerCase();
      const normalizedTarget = target.toLowerCase();
      if (mid_str < normalizedTarget) {
        left = mid_index + 1;
      } else {
        right = mid_index;
      }
      mid_index = this.getBinaryMidIndex(left, right);
    }
    return mid_index;
  }

  static getBinaryMidIndex(left: number, right: number): number {
    const midIndexRaw = (left + right) / 2;
    return Math.floor(midIndexRaw);
  }
}

export default BinarySearcher;
