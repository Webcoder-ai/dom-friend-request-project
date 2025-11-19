





let main=document.querySelector("main");
  let btn= document.querySelector(".btn");
   

        let arr = [
  "Rohit is Gabbar",
  "Prince is boy",
  "Raunak is teacher",
  "Divyansh is player",
  "Navneet is farmer"
];
     btn.addEventListener("click",()=>{
          let div= document.createElement("div"); 
        let x=  Math.random()*90;
        let y=   Math.random()*90;
        let c1=  Math.floor( Math.random()*256);
        let c2=  Math.floor( Math.random()*256);
        let c3=  Math.floor( Math.random()*256);  
        let a=  Math.floor( Math.random()* arr.length);  
                        
            div.style.width="200px";
            div.style.height="200px";
            div.style.background=`rgb(${c1},${c2},${c3})`;
             div.style.position="absolute";
            div.style.top=y+"%";
            div.style.left=x+"%";
              div.innerText=arr[a];
              div.style.display="flex";
              div.style.justifyContent="center";
              div.style.alignItems="center";
            main.appendChild(div)
     })





 