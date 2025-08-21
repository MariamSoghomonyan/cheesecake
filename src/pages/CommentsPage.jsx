import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function CommentsPage() {
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const loadingData = () => {
      fetch("https://jsonplaceholder.typicode.com/comments?_limit=20")
        .then((response) => response.json()) //tvyalnera talu inch vor dra hamar data->
        .then((data) => setData(data))
        .catch((err) => console.error(err));
    };

    loadingData();
  }, []);

  return (
    <div className="CommentsPage page   ">
      <h1>Comments</h1>

      <input
        type="search"
        placeholder="search here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <ol>
        {data
          .filter((elem) => elem.name.toLowerCase().includes(input.toLowerCase()))
          .map((elem) => (
            <li key={elem.id}>
              <Link to={"/comments/" + elem.id}>{elem.name}</Link>
            </li>
          ))}
      </ol>
    </div>
  );
}
