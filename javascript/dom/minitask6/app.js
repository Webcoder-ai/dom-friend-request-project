// same task 



    let btn=  document.querySelector(".btn");
      let h1= document.querySelector("h1");
     let inner= document.querySelector(".inner");

           let grow=0;
     btn.addEventListener("click",()=>{
        let stop=  setInterval(() => {
                grow++;
                  h1.textContent=grow +"%" ;
                  inner.style.width=grow+"%";
          }, 10);


          setTimeout(()=>{
             clearInterval(stop)
             btn.textContent="downloaded";
             btn.style.opacity="0.6"
            //  btn.disabled = true;
               btn.style.pointerEvents = "none";

          },1000)
     })