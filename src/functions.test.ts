import { describe, expect, test } from "vitest";
import { getDisplay, getDisplayOperator, calculate } from "./functions";

describe("getDisplay", () => {
  test("数字を入力できる", () => {
    expect(getDisplay("1", "")).toBe("1");
  });

  test("数字を連続入力できる", () => {
    expect(getDisplay("2", "1")).toBe("12");
  });

  test("0の後に数字を入力すると置き換わる", () => {
    expect(getDisplay("5", "0")).toBe("5");
  });

  test("小数点は0の後ろに追加できる", () => {
    expect(getDisplay(".", "0")).toBe("0.");
  });

  test("8桁以上は入力できない", () => {
    expect(getDisplay("9", "12345678")).toBe("12345678");
  });
});

describe("getDisplayOperator", () => {
  test("演算子を追加できる", () => {
    expect(getDisplayOperator("+", "12")).toBe("12+");
  });

  test("演算子は上書きされる", () => {
    expect(getDisplayOperator("*", "12+")).toBe("12*");
  });

  test("空文字ではマイナスのみ許可", () => {
    expect(getDisplayOperator("-", "")).toBe("-");
  });

  test("空文字でプラスは入力できない", () => {
    expect(getDisplayOperator("+", "")).toBe("");
  });
});

describe("calculate", () => {
  test("加算", () => {
    expect(calculate("2+3")).toBe("5");
  });

  test("減算", () => {
    expect(calculate("5-2")).toBe("3");
  });

  test("乗算", () => {
    expect(calculate("4*3")).toBe("12");
  });

  test("除算", () => {
    expect(calculate("8/2")).toBe("4");
  });

  test("0除算", () => {
    expect(calculate("5/0")).toBe("エラー");
  });

  test("空文字はそのまま返す", () => {
    expect(calculate("")).toBe("");
  });

  test("演算子で終わる式は計算しない", () => {
    expect(calculate("5+")).toBe("5+");
  });

  test("演算子がない式は計算しない", () => {
    expect(calculate("123")).toBe("123");
  });
});