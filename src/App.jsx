
import Boolean from "./Boolen"
import Numbers from "./number"
import String from "./string"
const App =()=>{
    
    const moviename = "DADA"
      const year = 2023
    
      return(
    
        <>
    
         <header>
           <div className="title">
            <h1 className='titlename'>{moviename}{year}</h1>
          </div>
        </header>
        <String/>
        
         <section>
          <Boolean/>
        </section> 
    
        <section>
          <Numbers/>
        </section>
         
      
        </>
      )
    
    }
    export default App