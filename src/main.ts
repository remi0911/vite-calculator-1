
import './style.css';

import { getDisplay ,getDisplayOperator , calculate} from './functions';

function main() {

    

  // ボタンを取得
  const inputButtons = document.querySelectorAll('.input-btn') as NodeListOf<HTMLButtonElement>;

  // 入力ボタンを押したとき
  inputButtons.forEach((button) => {
    button.addEventListener('click', () => {

      // 入力ボタンの data-value 属性を取得する
      const inputValue = button.dataset.value;

      // 現在の display の値を取得する
      const display = document.getElementById('display-value');
      const history = document.getElementById('history-value');

      const displayValue = display!.textContent || "";


      if (!inputValue) return; // ★修正：undefined防止

      // C でdisplayとhistory両方クリア
      if (inputValue === "C") {
        display!.textContent = "0";
        history!.textContent = "";
        history!.dataset.expression = "";

         

        return;
      }

      // 未入力及び既に小数点が入力されている状態で . を入力しても何もしない
      if (inputValue === "." && (displayValue === "" || displayValue?.includes("."))) {
        return;
      }

      const newDisplayValue = getDisplay(inputValue!, displayValue);

      display!.textContent = newDisplayValue;
    });
  });


//演算子のボタン
const operatorButtons = document.querySelectorAll('.operator-btn') as NodeListOf<HTMLButtonElement>;

operatorButtons.forEach((button) =>{
button.addEventListener('click', () => {
      // 入力ボタンの data-value 属性を取得する
      const operatorValue = button.dataset.value;


      const display = document.getElementById('display-value');
const history = document.getElementById(`history-value`)

      const displayValue = display!.textContent || "";
      const historyValue = history!.dataset.expression  || "";

      if (!operatorValue) return;



      

// ⭐︎先頭の - は負号として扱う
if (
  operatorValue === "-" &&
  (displayValue === "" || displayValue === "0") &&
  historyValue === ""
) {
  display!.textContent = "-";
  return;
}




      //history + display で式全体を作る
const currentExpression = historyValue + displayValue;

//演算子処理
const newExpression = getDisplayOperator(operatorValue, currentExpression);

//historyに式全体　本当の式

history!.dataset.expression = newExpression;

//見た目用
history!.textContent = newExpression
.replace(/\*/g, "×")
  .replace(/\//g, "÷");

//次の入力のためにdisplayを空にする
display!.textContent = "";
    });
});




//
const submitButton =
  document.querySelector('.submit-btn') as HTMLButtonElement;


submitButton.addEventListener('click', () => {

  const display = document.getElementById('display-value');
  const history = document.getElementById(`history-value`)


  const displayValue = display!.textContent || "";
  const historyValue = history!.dataset.expression || "";

if (displayValue === "") {
  return;
}
if (historyValue === "") {
  return;
}


  const expression = historyValue + displayValue;

const lastChar = expression.slice(-1);

// 演算子が含まれていないなら何もしない
if (
  !expression.includes("+") &&
  !expression.includes("-") &&
  !expression.includes("*") &&
  !expression.includes("/")
) {
  return;
}

// 演算子で終わっているなら何もしない
if (
  lastChar === "+" ||
  lastChar === "-" ||
  lastChar === "*" ||
  lastChar === "/"
) {
  return;
}



 //計算 
  const result = calculate(expression);

//履歴に＝残す
 history!.textContent =
  expression.replace(/\*/g, "×").replace(/\//g, "÷") + "=";

  history!.dataset.expression = "";

//結果
  display!.textContent = result;

});

}
main();
