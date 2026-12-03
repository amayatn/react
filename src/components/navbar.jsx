import {Link} from 'react-router-dom'



function Navbar(){
  return(
    <nav>
      <h2>MyWebsite</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/service">Service</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
      <button>Logout</button>
    </nav>
  );
}


export default Navbar