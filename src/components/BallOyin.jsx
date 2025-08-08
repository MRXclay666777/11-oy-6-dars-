import React, { useReducer } from "react";

// 🔵 1. Boshlang’ich holat
const boshlanish = {
  ball: 0
};

// ⚙️ 2. Qoidalar funksiyasi (reducer)
function qoidalar(state, action) {
  switch (action.type) {
    case "QOSH20":
      return { ball: state.ball + 20 };
    case "QOSH50":
      return { ball: state.ball + 50 };
    case "QOSH70":
      return { ball: state.ball + 70 };
    case "AYIR20":
      return { ball: state.ball - 20 };
    case "AYIR50":
      return { ball: state.ball - 50 };
    case "AYIR70":
      return { ball: state.ball - 70 };
    case "NOLGA":
      return { ball: 0 };
    default:
      return state;
  }
}

// ✳️ 3. Asosiy komponent
const BallOyin = () => {
  const [state, dispatch] = useReducer(qoidalar, boshlanish);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>🔵 Ball: {state.ball}</h1>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => dispatch({ type: "QOSH20" })}>+20</button>
        <button onClick={() => dispatch({ type: "QOSH50" })} style={{ margin: "0 10px" }}>
          +50
        </button>
        <button onClick={() => dispatch({ type: "QOSH70" })}>+70</button>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => dispatch({ type: "AYIR20" })}>−20</button>
        <button onClick={() => dispatch({ type: "AYIR50" })} style={{ margin: "0 10px" }}>
          −50
        </button>
        <button onClick={() => dispatch({ type: "AYIR70" })}>−70</button>
      </div>

      <button onClick={() => dispatch({ type: "NOLGA" })}>🔁 Nolga tushurish</button>
    </div>
  );
};

export default BallOyin;
