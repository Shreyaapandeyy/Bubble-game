 
 const TimerVal = document.querySelector('#timerval');


 let score = 0;
 let timer = 60;
 let rn =  0;
 
 function makeBubble(){
     var clutter = "";
for(var i=1;i<=102;i++){

     let  randno = Math.floor(Math.random() * 10);

     clutter  += `<div class="bubble">${randno}</div>`;

}
document.querySelector('#pbtm').innerHTML = clutter;
 }
 
 function runTimer(){
  let timerInt = setInterval(()=>{ 
     if(timer>0){
          timer--;
          TimerVal.textContent = timer;
     } 
     else{
          document.querySelector("#pbtm").innerHTML = `<h1> Game Over</h1>`;
          clearInterval(timerInt);
     }

},1000);

 }

 function getNewHit(){

      rn = Math.floor(Math.random() * 10);
     document.querySelector('#Hitno').innerText = rn;
 }

  function increaseScore(){
   score += 10;

   document.querySelector('#scoreval').textContent = score;

  }

  let val=0;
  document.querySelector("#pbtm").addEventListener("click",(e)=>{
      val= Number(e.target.textContent);
      if(val===rn){
          increaseScore();
          makeBubble();
          getNewHit();
      }
  });


  





 getNewHit();
 makeBubble();
 runTimer();
  