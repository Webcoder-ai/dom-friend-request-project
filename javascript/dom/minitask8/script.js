     let btn1= document.querySelector(".btn1");
     let text=document.querySelector("h6");


           let check=0;
     btn1.addEventListener("click",()=>{

            if(check===0){
                    text.innerText="Friend";
                      btn1.innerText="Remove";
                      text.style.color="blue";
                      check=1;
            }
            else{
                 text.innerText="stranger";
                      btn1.innerText="Add Friend";
                      text.style.color="red";
                      check=0;
            }

   });