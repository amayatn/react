// function Hero(){
//   return(
//     <section className="hero">
//       <div className="hero-content">
//         <h1>welcome to mywebsite</h1>
//         <p>
//           We create modern, responsive and user-friendly website.
//           Build Your online presence with our professional services.
//         </p>
//         <button>Get Started</button>
//       </div>
//       <div className="hero-image">
//        <img src="https://tse4.mm.bing.net/th/id/OIP.VPPJMlPrhVX0HOpxp554dAHaEJ?r=0&pid=Api&P=0&h=180" alt=""/>
//       </div>
//     </section>
//   );
// }

// export default Hero



function Hero({ title, description, buttonText, image }) {
    return (
        <section className="hero">

            <div className="hero-content">
                <h1>{title}</h1>

                <p>{description}</p>

                <button>{buttonText}</button>
            </div>

            <div className="hero-image">
                <img src={image} alt="Hero" />
            </div>

        </section>
    )
}

export default Hero
