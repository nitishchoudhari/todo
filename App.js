import { createRoot } from "react-dom/client";
import { Todo } from "./src/components/Todo";
import { TodoList } from "./src/components/TodoList";

const root = createRoot(document.getElementById("root"));

root.render(<TodoList />)