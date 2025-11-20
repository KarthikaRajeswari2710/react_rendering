import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <h1>LOGO</h1>

      <div>
        <Link className="linklist" to="/">HOME</Link>
        <Link className="linklist" to="/SERVICE">SERVICE</Link>
        <Link className="linklist" to="/ABOUT">ABOUT</Link>
        <Link className="linklist" to="/PRODUCT">PRODUCT</Link>
      </div>
    </div>
  );
};

export default Navbar;
