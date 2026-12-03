
// import './App.css'
// // function App(){
// //   return(
// //     <div class="demo">
// //       <h1>Hello</h1>
// //       <p>my first react website</p>
// //     </div>
// //   )
// // }


// // function Demo(){
// //   return(
// //     <div class="container">
// //       <h1>hi</h1>
// //       <p>welcome</p>
// //       <button>click me</button>
      
// //     </div>

// //   )
// // }

// // function show(){
// //   return(
// //     <div>
// //     <App/>
// //     <Demo/>
// //     </div>
// //   )
// // }

// // export default show


// // function Angga(){
// //   return(
// //     <div class="container">
// //       <div class="card-container">
// //         <div class="logo">
// //           <img src="" alt="" />
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }






// function App() {
//   const courses = [
//     {
//       icon: 'RE',
//       name: 'Mastering React Hooks',
//       students: '1,240 siswa',
//       color: 'cyan'
//     },
//     {
//       icon: 'TS',
//       name: 'Advanced TypeScript',
//       students: '890 siswa',
//       color: 'blue'
//     },
//     {
//       icon: 'UI',
//       name: 'UI/UX Design Fundamentals',
//       students: '2,100 siswa',
//       color: 'pink'
//     }
//   ]

//   return (
//     <div className="page">

//       <div className="profile-card">

//         {/* Profile Section */}
//         <div className="profile-header">

//           <div className="avatar">
//             <span>A</span>
//             <div className="online"></div>
//           </div>

//           <div className="profile-info">
//             <h2>Angga Risky <span className="verified">✓</span></h2>
//             <p>Senior Product Designer</p>

//             <div className="stats">
//               <div>
//                 <h3>24</h3>
//                 <small>Kursus</small>
//               </div>

//               <div>
//                 <h3>12.5K</h3>
//                 <small>Student</small>
//               </div>

//               <div>
//                 <h3>4.9</h3>
//                 <small>Rating</small>
//               </div>
//             </div>

//           </div>
//         </div>

//         {/* Edit Button */}
//         <button className="edit-btn">
//           ✎ &nbsp; Edit Profile
//         </button>

//         <hr />

//         {/* Popular Courses */}
//         <h3 className="course-heading">Kursus Terpopular</h3>

//         <div className="course-list">

//           {courses.map((course, index) => (
//             <div className="course-item" key={index}>

//               <div className={`course-icon ${course.color}`}>
//                 {course.icon}
//               </div>

//               <div className="course-details">
//                 <h4>{course.name}</h4>
//                 <p>♙ &nbsp; {course.students}</p>
//               </div>

//               <span className="arrow">→</span>

//             </div>
//           ))}

//         </div>

//       </div>
//     </div>
//   )
// }

// export default App



// import './App.css'

// import img from '.assets/hero.png'

// import imgs from './assets/images.png'

// function App(){
//   <div class="demo">
//     <h1 style={{textDecoration:'underline'}}>Welcome</h1>
//     <p>my first react class</p>
//     <button>click me</button>
//     <img src="https://up.yimg.com/ib/th/id/OIP.PWBeZx1dLg70P7maWXGNWgHaE7?pid=Api&rs=1&c=1&qlt=95&w=149&h=99" alt="" />
//     <img src="/favicon.svg" alt="" />
//     <img src={img} alt="" />
//   </div>
// }

// export default App



// import './App.css'

// import Navbar from './components/navbar.jsx'
// import Hero from './components/hero.jsx'
// import Features from './components/features.jsx'
// import Footer from './components/footer.jsx'
// import { useState } from 'react'

// function App(){

//   const[darkMode,setDarkMode]=useState(false)
//   return(
//     <div className={darkMode ? 'dark' : 'light'}>
//       <Navbar/>

//       <button
//           className='theme-toggle'
//           onClick={()=>setDarkMode(!darkMode)}>
//             {darkMode ? '☀️' : '🌙'}
//       </button>
//       <Hero/>
//       <Features/>
//       <Footer/>
//     </div>
//   );
// }

// export default App






// import './App.css'

// function App({image,name,price}) {
//   return(
// <>
//     <div className='card'>

//       <img src={image} alt="" />
//       <h1>{name}</h1>
//       <p>{price}</p>
//       <button>Buy Now</button>
//     </div>
// </>
//   );
// }


// function Products(){
//   return(
//     <div className="cards">
//       <App
//        image="https://up.yimg.com/ib/th/id/OIP.kjXyROOpqtkiC7DwcXtWggHaF8?pid=Api&rs=1&c=1&qlt=95&w=120&h=96"
//        name="computer"
//        price={4200}
// />
//       {/* <App
//        image="https://tse3.mm.bing.net/th/id/OIP.xcQ4H-2j7e3v7W8-6VdZlQHaGP?r=0&pid=Api&h=220&P=0"
//        name="printer"
//        price={3345}
// />

//       <App
//        image="https://up.yimg.com/ib/th/id/OIP.HGgwqJVTw-3h3u_MUQLEQwHaFw?pid=Api&rs=1&c=1&qlt=95&w=156&h=121"
//        name="scanner"
//        price={3900}
// />
//       <App
//        image="https://up.yimg.com/ib/th/id/OIP.kjXyROOpqtkiC7DwcXtWggHaF8?pid=Api&rs=1&c=1&qlt=95&w=120&h=96"
//        name="fgh"
//        price={1346}
// />

//  </div>
//   );
// }

// export default Products */}

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/home'
import About from './pages/about'
import Service from './pages/service'
import Contact from './pages/contact'
import Login from './pages/login'
import Register from './pages/register'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/service" element={<Service />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App