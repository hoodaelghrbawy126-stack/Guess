    secret_number=Math.round(Math.random()*10)

let btn=document.getElementById("btn_check")
btn.addEventListener("click",function(){
    let user_guess=Number(document.getElementById("guess").value)

    let result=document.getElementById("message")

    if(!user_guess){
        result.textContent="You didn't enter a number !"
        result.style.color="red"
        return
    }

    if(user_guess==secret_number){
        result.textContent="Correct"
        result.style.color="green"
    }
    else if(user_guess>secret_number){
        result.textContent="the number is less than "+user_guess
        result.style.color="blue"
    }
    else{
        result.textContent="the number is greater than "+user_guess
        result.style.color="blue"
    }
})
btn1=document.getElementById("btn_start")
btn1.addEventListener("click",function(){
    msg=document.getElementById("message")
    msg.textContent="Start again"
    msg.style.color="orange"
    document.getElementById("guess").value=""
    secret_number=Math.round(Math.random()*10)
    
})

