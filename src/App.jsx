import {useState} from 'react'

const App = () => {

  const [inputText, setInputText] = useState("");
  const [list, setList] = useState([]);

  const addToList = (e) => {
    e.preventDefault();
    setList([...list, {id: Date.now(), inputText, done: false}]);
    setInputText("")
  }

  const handleMark = (id) => {
    setList(
      list.map(item => item.id == id ? {...item, done: !item.done} : item)
    )
  }

  const deleteItem = (id) => {
    setList(list.filter(item => item.id !== id))
  }

  return (
    <div>
      <form>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button type='submit' onClick={(e) => addToList(e)}>add item</button>
      </form>

      <div>
        {list.map((ele) => {
          console.log(ele);

          return (
            <div key={ele.id}>
              <input
                type="checkbox"
                checked={ele.done}
                onChange={() => handleMark(ele.id)}
              />
              <span
                style={{ textDecoration: ele.done ? "line-through" : "none" }}
              >
                {ele.inputText}
              </span>
              <button onClick={() => deleteItem(ele.id)}>delete</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App