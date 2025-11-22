// task


    let card= document.querySelector(".card");
    let love=  document.querySelector("i");

    card.addEventListener("click",()=>{
        love.style.opacity=1;
         love.style.transform="translate(-50%, -50%) scale(1.3) rotate(0deg)";

         setTimeout(() => {
                love.style.opacity=1;
         love.style.transform="translate(-50%, -700%) scale(1.3) rotate(180deg)";
              
         }, 900);

         setTimeout(() => {
            love.style.opacity=0;
         love.style.transform="translate(-50%, -50%) scale(0) rotate(0deg)";
            
         },1000);
         
         setTimeout(() => {
         love.style.transform="translate(-50%, -50%) scale(0) rotate(-60deg)";
            
         },1400);
    })