
import cards from "../../assets/Cards.png"
import styles from "./Hero.module.css";

function Hero (){
    return<>
    <div className="row align-items-center">
            <div className="col-12 col-md-5">
                <h1 className={styles.text}>
                    The <span >#1</span> Job Board for 
                        Hiring or Find your next job in <span >Egypt</span>
                </h1>

                <p >
                        Each month, more than 3 million job seekers turn to website in 
                        their search for work, making over 140,000 applications every single day.
                    </p>

            </div>


        <div className="col-12 col-md-2 "> </div>
         

         <div className="col-12 col-md-5">
            <div >
                <img src={cards} />

            </div>
         </div>
        </div>
    </>
        
   
}

export default Hero;
