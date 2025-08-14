import  { link } from 'react-router-dom';

export default function Header() {
   return(
       <header style={{padding:"10px",backgroundColor:"white",display:"flex",justifyContent:"space-between",flexWrap:'wrap'}}>
        <h1>Guardian Lamps Store</h1>
        <nav style={{display:"flex",gap:"10px"}}>
        <link to="/login">Login</link>
        <link to="/signup">SignUp</link>
        <link to="/products">Products</link>
        </nav>
        </header>


   )




}