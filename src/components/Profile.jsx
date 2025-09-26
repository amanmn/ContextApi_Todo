import React, { useContext, useEffect } from 'react'
import { TodoContext } from '../context/ContextProvider'

const Profile = () => {
  const { data, removeTodo } = useContext(TodoContext);
  // const { data } = props;

  useEffect(() => {
    console.log(data);
  }, [data])

  return (
    <div>
      <h1>Todos</h1>

      {data && data.map((item, index) => {
        return (
          <ul>
            <li key={item.id}> {item} <button onClick={() => removeTodo(item)}>X</button></li>
          </ul>
        )
      })}

    </div>
  )
}

export default Profile
