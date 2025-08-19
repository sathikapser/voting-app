import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav>
      <h1>Voting App</h1>
      <div>
        <Link to="/">Vote</Link>
        <Link to="/results">Results</Link>
      </div>
    </nav>
  );
};

export default NavBar;
