import { useState, type ChangeEvent } from "react";
import "./App.css";
import { useAppSelector } from "./lib/hooks/appStore";
import { useDispatch } from "react-redux";
import { addNewTodo, toggleTodo } from "./store/slices/todoSlice";
import { langSlice } from "./store/slices/language";
import { themeSlice } from "./store/slices/theme";

function App() {
  const dispatch = useDispatch();

  const [newTodo, setNewTodo] = useState<string>("");

  const { lang, theme } = useAppSelector((magazine) => {
    return magazine;
  });
  const todo = useAppSelector((magazine) => {
    return magazine.todos;
  });

  function onSubmit(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  function InputValueHandler(e: ChangeEvent<HTMLInputElement>) {
    setNewTodo(e.target.value);
    const janytapshrma = {
      todo: newTodo,
      id: crypto.randomUUID() as string,
      isCompleted: true,
    };
    // "@ts-ignore"
    dispatch(addNewTodo(janytapshrma));
    setNewTodo("");
  }

  function toggleTodoHandler(id: number) {
    dispatch(toggleTodo(id));
  }

  function changeLang(til: string) {
    dispatch(langSlice.actions.changeLanguage(til));
  }

  const translate = {
    EN: "Todo App",
    RU: "Список для дел",
    KG: " Тапшырмалардын тизмеси",
  };

  function changeThemeHandler(tema: string) {
    dispatch(themeSlice.actions.changeTheme(tema));
  }

  return (
    <div className={`${theme.theme !== "light" ? "bg-[black] text-[white]":"bg-[white] text-[black]"} `}>
      <h1>
        {translate[lang.lang]} {lang.lang}
      </h1>
      <button onClick={() => changeLang("KG")}>Тилди озгорт </button>
      <br />
      <button onClick={() => changeLang("EN")}>Change Language</button>
      <br />
      <button onClick={() => changeLang("RU")}>Изменить язык</button>
      <br />
      <button onClick={() => changeThemeHandler("light")}>Изменить светлую</button>
      <br />
      <button onClick={() => changeThemeHandler("dark")}>Изменить темную</button>
      <br />
      <form onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Add new todo"
          onChange={InputValueHandler}
          value={newTodo}
        />
        <button type="submit">Add Todo</button>
      </form>
      <div className="flex  max-w-[600px] m-auto">
        {todo.map((el) => (
          <div
            className={`border border-[gray] p-[10px] m-[10px] ${
              el.isCompleted && "bg-[grey]"
            }`}
            key={el.id}
          >
            {el.todo}
            <input
              onChange={() => toggleTodoHandler(el.id)}
              type="checkbox"
              defaultChecked={el.isCompleted}
            />
          </div>
        ))}
      </div>
      ;
    </div>
  );
}

export default App;