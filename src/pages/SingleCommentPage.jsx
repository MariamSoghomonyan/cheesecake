import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export function SingleCommentPage() {
  const [comment, setComment] = useState({});
  const { id } = useParams();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments/"+id)
      .then((response) => response.json()) //tvyalnera talu inch vor dra hamar data->
      .then((data) => setComment(data))
      .catch((err) => console.error(err));;
  },[id]);

  return (
    <div className="SingleCommentPage page">
      <h1>Single Comment Page-{id}</h1>

      <p><b>ID</b>-{comment.id}</p>
      <p><b>Name</b>-{comment.name}</p>
      <p><b>EMAIL</b>-{comment.email}</p>
      <p><b>BODY</b>-{comment.body}</p>
      
    </div>
  );
}
