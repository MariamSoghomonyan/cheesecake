import {useNavigate } from "react-router-dom";

export function ContactPage() {
  const navigate = useNavigate();

  const func = () => {
      const question = window.confirm("Duq hastat uzum eq gnal about page");
      
    if (question) {
      navigate("/about");
    }
  };
  return (
    <div className="ContactPage page">
      <h1>Message</h1>

      <button onClick={func}>
        Ete uzum eq mer masin avelin imanal seghmeq aystegh
      </button>
      <br />

      <textarea cols={60} rows={15}></textarea>
      <img src="images/contactPage.jpg" alt="contact-page" />
      <br />
      <button>Send message</button>
    </div>
  );
}
