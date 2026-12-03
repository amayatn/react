// import { Link } from 'react-router-dom'


// import Navbar from '../components/navbar.jsx'
// import Footer from '../components/footer.jsx'
// import Features from '..components/features.jsx'

// function Services(){
//     return(
//         <div>
//             <Navbar/>

//             <section className='services-section'>
//                 <h2 className='heads'>Our Services</h2>
//                 <p className='services-intro'>
//                     We provide professional digital services to help your business grow.
//                 </p>

//                 <div className="cards">
//                     <Card
//                      image=""
//                      title=""
//                      description=""></Card>
                     
//                    </div> 
              
//             </section>
//       </div>
//     )
// }



import { Link } from 'react-router-dom'

import Navbar from '../components/navbar.jsx'
import Footer from '../components/footer.jsx'
import Features from '../components/features.jsx'

function Service() {
    return (
        <div>
            <Navbar />

            <section className="services-section">

                <h2 className="heads">Our Services</h2>

                <p className="services-intro">
                    We provide professional digital services to help your business grow.
                </p>

                <div className="cards">
                    <Features />
                </div>

            </section>

            <Footer />
        </div>
    )
}

export default Service
