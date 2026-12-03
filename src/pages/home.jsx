


import "../App.css"

import Navbar from '../components/navbar.jsx'
import Hero from '../components/hero.jsx'
import Features from '../components/features.jsx'
import Footer from '../components/footer.jsx'

function Home() {
    return (
        <div>

            <Navbar />

            <Hero
                title="Welcome To Mywebsite"
                description="We create modern, responsive and user-friendly websites. Build your own website."
                buttonText="Get Started"
                image="https://tse4.mm.bing.net/th/id/OIP.VPPJMlPrhVX0HOpxp554dAHaEJ?r=0&pid=Api&P=0&h=180" 
            />

            <Features />

            <Footer />

        </div>
    )
}

export default Home
