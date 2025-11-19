import image from './assets/DADA/maxresdefault.jpg'



const Boolean = ()=>{

    const on = true;
    const off = false;

    const value = null;

    const movieTicketDetails = [
    {moviename:"DADA",time:"2pm to 5pm",location:"Kasi Talkies"}
    ,{moviename:"DADA",time:"1pm to 4pm",location:"PVR, Chennai"},
    {moviename:"DADA",time:"9pm to 11pm",location:"Rohini"}]   

    const heromane = "kavin"
    const heroinename = "abarnadass"

    const datas = {moviename:"DADA",heroname:"kavin",heroinename:"abarna dass",year:"2023"}

    const para = "DADA was released on 2023, where it received highly positive reviews from audience and critics.[2][3] The film was applauded for its direction, screenplay, cast performances, and music. It became a superhit at the box office"
return(
    <>

    {on?<section> 
     
        <div className="ternary">
         <img src={image}  />
        </div>
     </section>:<p>{"The image is not available"}</p>}

     {value ?? (
       <section>
        <div className='nullish'>
           <p>{`${para}`}</p>
        </div>
       </section>
     )}

       {on &&
          <section>
            <div className='optional'>
               <img src={image}  />
               
            </div>
          </section>}

    <section style={{marginTop:"20px",display:"flex",justifyContent:"center",alignItems:"center"}}>

    <div className='box'>
     <h1>{datas.moviename}</h1>
     <p>{datas.heroname}</p>
     <h3>{datas.heroinename}</h3>
     <h5>{datas.year}</h5>

    </div>

   </section>

    <div className='ticketmain'>


   
   {movieTicketDetails.map((e,i)=>(
      <div className='ticket_details' key={i}>

            
            <div className='ticket_booking'>
                <h1>Movie Name: {e.moviename}</h1>
                <p>Location:{e.location}</p>
                <p>Show Time:{e.time}</p>
                <button>Book Now</button>
            </div>
</div>
   ))}


    
   </div>


     
    </>
)
}
export default Boolean