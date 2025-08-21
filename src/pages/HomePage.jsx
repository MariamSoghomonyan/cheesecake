import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <div className="HomePage page">
      <h1>Welcome to my website</h1>
      <img src="images/homePage.jpg" alt="" />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut unde ex
        voluptas autem aspernatur ratione quas nam voluptates nemo numquam?
      </p>
      <br />
      <Link to="/contact">Seghmeq aystegh kapi hamar</Link>
    </div>
  );
}
