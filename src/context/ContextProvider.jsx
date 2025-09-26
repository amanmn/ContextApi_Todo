import React, { createContext } from "react";

export const TodoContext = createContext(null);

function ContextProvider({ children }) {
    const [data, setData] = React.useState([]);

    const handleSubmit = (newTodo) => {
        setData((prev) => [...prev, newTodo.Trim()])
    }

    React.useEffect(() => {
        console.log("Context data changed:", data);
    }, [data]);

    return (
        <TodoContext.Provider value={{ data, setData, removeTodo, handleSubmit }}>
            {children}
        </TodoContext.Provider>
    );
}

export default ContextProvider;