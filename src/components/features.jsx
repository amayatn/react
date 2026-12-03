function FeatureCard({head,para}){
  return(
     <div className="card">
      <h3>{head}</h3>
      <p>{para}</p>
     </div>
  );
}

function Features(){
  return(
    <section>
      <h2>Our Features</h2>

      <div className="cards">
        <FeatureCard
        
        head="Fast Performance"
        para="optimized websites for fast loading speed."
        />

         <FeatureCard
           head="Responsive Design"
           para="Works perfectly on mobile and desktop."
        />

          <FeatureCard
            head="modern UI"
            para="Clean and professional interface design."
        />
      </div>
      
    </section>
  );
}

export default Features