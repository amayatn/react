
import Navbar from '../components/navbar.jsx'
import Hero from '../components/hero.jsx'
import Footer from '../components/footer.jsx'

function About(){
    return(
        <div>
            <Navbar/>
            <Hero
            title="About Us"
            description="MyWebsite is a modern web development company focused on building responsive, 
            fast and user-friendly websites. We help businesses grow their online presence with 
            professional design and development solutions."
            buttonText="know more"
            image="https://tse4.mm.bing.net/th/id/OIP.VPPJMlPrhVX0HOpxp554dAHaEJ?r=0&pid=Api&P=0&h=180"
            />
            <Footer/>

        </div>
    )
}

export default About