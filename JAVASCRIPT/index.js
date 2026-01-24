console.log("Hello");

let btn = document.querySelector("button")
let body =  document.querySelector("body")
let isDark = true

  btn.addEventListener("click", function(){
       body.style.background = "red"
       if(isDark)
       {
        body.style.background = "orange"
       }
       else
       {
        body.style.background = "blue"
       }
       isDark =!isDark
  })
  