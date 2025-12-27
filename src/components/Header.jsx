import chef from "../assets/image/chef.png";

export default function Header(){
 return (
  <header className="header">
    <img src={chef} alt="Chef Logo" className="cheflogo"/>
    <h1 className="heading">Chef Claude</h1>
  </header>
 );
}