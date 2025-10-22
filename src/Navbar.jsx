import React from 'react'
import { Link,NavLink} from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      {/*<ul>
        <a href="https://amazon.com"><li>home</li></a>
        <a href="https://zomato.com"><li>about</li></a>
      </ul>*/}
      <Link to='/h'>Home</Link>
      <br />
      <Link to='/ab'>About</Link>
      <br />
      <Link to='/con'>Contact</Link>
      <br />
      <Link to='/Todo'>TodoApp</Link>
    </div>
  )
}

export default Navbar