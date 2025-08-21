import { useNavigate } from "react-router-dom";

export function AboutPage() {
    const navigate = useNavigate();

    const goBack=()=> {
        navigate(-1);   
    }
  return (
    <div className="AboutPage page">
          <h1>About page</h1>
          <img src="/images/aboutPage.jpg" alt="about-page" />
          <button onClick={goBack}>Go back</button>
      <ul>
        <li>Tea</li>
        <li>Milk</li>
        <li>Juice</li>
        <li>Coffee</li>
        <li>Ice cream</li>
      </ul>
    </div>
  );
}
