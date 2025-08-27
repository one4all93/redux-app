import React, { useEffect, useState } from 'react';
import logo from './logo.svg';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from './reducers/index'
import { fetchPosts } from './actions/posts';

type props = {
  value: any;
  onIncrement: ()=> void;
  onDecrement: ()=> void;
}

interface Post {
    useId: number,
    id : number,
    title : string,
}

function App({value,onIncrement,onDecrement}:props) {

  const dispatch = useDispatch();

  const counter = useSelector((state:RootState)=> state.counter);
  const todos =  useSelector((state:RootState)=> state.todos);
  const posts:Post[] = useSelector((state:RootState)=> state.posts);

  const [todoValue, setTodoValue] = useState("");

  useEffect(()=> {
    dispatch(fetchPosts());
  },[dispatch])

  // const fetchPosts = ():any => {
  //   return async function fetchPostsThunk(dispatch:any, getState:any){
  //     const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
  //     dispatch({ type: "FETCH_POSTS", payload : res.data})
  //   }
  // }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
    setTodoValue(e.target.value);
  }
  const addTodo = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch({ type: "ADD_TODO", text: todoValue});
    setTodoValue("");
  }

  return (
    <div className="App">
      Clicked: {counter} times
      <button onClick={onIncrement}>
        +
      </button>
      <button onClick={onDecrement}>
        -
      </button>

      <ul>
        {todos.map((todo, index)=> <li key={index}>{todo}</li>)}
      </ul>

      <form onSubmit={addTodo} action="">
        <input type="text" value={todoValue} onChange={handleChange}/>
        <input type="submit" />
      </form>

      <ul>
        {posts.map((post,index)=> <li key={index}>{post.title}</li>)}
      </ul>

    </div>
  );
}

export default App;
