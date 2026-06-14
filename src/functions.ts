export function getDisplay(
  pressed: string,
  current: string,
): string {
  let result: string;

  const currentWithoutDecimalPoint = current.replace(".", "");

  // current は 小数点を除いて7桁以下か？
  if (currentWithoutDecimalPoint.length < 8) {
    // 7桁以下なら、pressed を current の末尾に追加したものを result とする

if (current === "0" && pressed !== ".") {
  result = pressed;
} else {

    result = current + pressed;
  } 
}else {
    // 8桁以上なら、current を result とする
    result = current;
  }

  return result;


}


export function getDisplayOperator(
newOperator : string,
currentDisplay: string,
): string {


//空または0ならマイナスだけ許可
if (currentDisplay === "" || currentDisplay === "0"){
if (newOperator === "-") {
return "-"
}else {
return currentDisplay;
}
}


const lastChar = currentDisplay.slice(-1);

  // 末尾が演算子なら上書き
if (isOperator (lastChar)){
    return currentDisplay.slice(0,-1) + newOperator;
}
else{
    return currentDisplay + newOperator ;

}
}

function isOperator(value: string): boolean {
  return value === "+" || value === "-" || value === "*" || value === "/";
}


//★8桁超えた時の指数表記用
function   formatResult(value: number): string {
  const resultString = String(value);


//★小数点とマイナスを除いて8桁超えたら指数表記
if (resultString.replace(".", "").replace("-", "").length > 8) {
    return value.toExponential(7);
  }

return resultString;
}
export function calculate(expression: string) : string {

//空ならそのまま
if(expression === "") {
return expression;
}

const lastChar = expression.slice(-1);

//演算子で終わっていたら計算しない
if (isOperator(lastChar)) {
    return expression;

}

//演算子が含まれていなければ計算しない
if (
    !expression.includes("+") &&
    !expression.includes("-") &&
    !expression.includes("*") &&
    !expression.includes("/")
  ) {
    return expression;
  }


try {
    const numbers = expression.split(/[\+\-\*\/]/).map(Number);
    const operators = expression.match(/[\+\-\*\/]/g);

    if (!operators || numbers.length === 0) {
      return expression;
    }

    let result = numbers[0];

    for (let i = 0; i < operators.length; i++) {
      const operator = operators[i];
      const nextNumber = numbers[i + 1];

      switch (operator) {
        case "+":
          result += nextNumber;
          break;

        case "-":
          result -= nextNumber;
          break;

        case "*":
          result *= nextNumber;
          break;

        case "/":
          // ★修正：0除算
          if (nextNumber === 0) {
            console.error("0除算エラー");
            return "エラー";
          }
          result /= nextNumber;
          break;
      }
    }

    // ★修正：formatResult を使う
    return formatResult(result);

  } catch (error) {
    console.error("計算エラー:", error);
    return "エラー";
  }
}










  

  





