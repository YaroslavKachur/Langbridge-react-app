import { useState } from "react";
import Mainbar from "./main-content";

export default function Home() {
return(
    <div>
    <section style={{
        backgroundColor:"#F9F9F9", 
        height:"640px", width:"1072px", 
        borderRadius:"25px",
        border: `solid 1px rgba(0, 0, 0, 0.3)`,
        overflowY: 'auto',
    display:'flex', flexDirection:'column',
        justifyContent:'center',
        alignItems:'center'}}

        > 
        <img src="/src/png/camphoto_1804928587 1.png" alt="just img" style={{width:"190px", height:"240px"}}/>
            <h2 style={{fontSize:'20px', width:'580px'}}> 
            This Website does not guarantee that the program is 100% accurate, 
            as this website was created by a student for a school project in 2026. 
            be Please note that this website currently contains only a small portion of the English language program; 
            in the future, it will include a German language program, but there is no specific date yet.
             </h2>
         </section>

        </div>
)
}



