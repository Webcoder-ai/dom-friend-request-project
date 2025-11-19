// step 1 create div

//    let main= document.querySelector("main");


    // let div= document.createElement("div");
    //  div.style.width="100px";
    //  div.style.height="100px";
    //  div.style.background="blue";
    //  div.style.position="absolute";
    //   div.style.left="500px"
    
    // main.appendChild(div);
    



    // create best project paper

       let main= document.querySelector("main");
      let btn= document.querySelector(".btn"); 

      btn.addEventListener("click",()=>{

       let x= Math.random()*100;
       let y= Math.random()*100;
       let c1= Math.floor(Math.random()*256);
       let c2= Math.floor(Math.random()*256);
       let c3=Math.floor(Math.random()*256);
       


       let div=  document.createElement("div") ;
           div.style.width="100px";
           div.style.height="100px";
           div.style.position="absolute";
           div.style.top= x+"%";
           div.style.left=y+ "%";
           div.style.background=`rgb(${c1},${c2},${c3})`; 
           div.style.transform = "rotate(360deg) scale(1.2) perspective(500px) rotateX(20deg)";
             div.style.boxShadow = "0 0 20px white, 0 0 40px white";
             div.style.animation = "spin 2s linear infinite";
           main.appendChild(div);
           
      })








//      let btn= document.querySelector(".btn");
//     let main= document.querySelector("main");

//     btn.addEventListener("click",()=>{
//        let x=  Math.floor( Math.random()*100);
//        let y=  Math.floor( Math.random()*100);
//        let c1=  Math.floor( Math.random()*256);
//        let c2=  Math.floor( Math.random()*256);
//      let c3= Math.floor( Math.random()*256);


//       let div= document.createElement("div");
//          div.style.height="100px";
//          div.style.width="100px";
//          div.style.position="absolute";
//          div.style.top=x+"%"
//          div.style.left=y+"%";
//          div.style.background=`rgb(${c1},${c2},${c3})`;
//          div.style.transform="rotate(360deg) scale(1.5) perspective(900px) ";
//          div.style.boxShadow="0px 0px 50px orange, 0px 0px 8px white";
//              div.style.animation = "spin 2s linear infinite";
          
//    main.appendChild(div)       
//     })



// same but for text

//   let arr=["Rohit singh is Gabbar","Prince singh is chaka","Raunak is Chamk chalo","Divyansh is my supoter","Navnet is husband of chaka"];
//      let btn= document.querySelector(".btn");
//       let main=document.querySelector("main");
//      btn.addEventListener("click",()=>{

          
//          let x= Math.random()*80;
//          let y= Math.random()*80;
//           let rot=Math.random()*360; 
//           let scl=Math.random()*2;    
//            let c1= Math.floor(Math.random()*256);
//            let c2= Math.floor(Math.random()*256);
//            let c3= Math.floor(Math.random()*256);

//          let a= Math.floor( Math.random()* arr.length);

//     let h1= document.createElement("h1");
//             h1.textContent=arr[a];
//             h1.style.position="absolute";
//             h1.style.top= x+"%";
//             h1.style.left= y+"%";
//             h1.style.rotate=rot +"deg";
//              h1.style.scale=scl;
//            h1.style.background = `linear-gradient(45deg,
//     rgb(${c1},0,0),
//     rgb(0,${c2},0),
//     rgb(0,0,${c3})
// )`;




//                h1.style.webkitBackgroundClip = "text";
// h1.style.color = "transparent";
            
//             main.appendChild(h1)        
//      })
