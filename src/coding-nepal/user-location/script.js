const button = document.querySelector("button");

button.addEventListener("click", ()=>{
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(onSuccess, onError);
    }else{
        button.innerText = "Your browser not support"
    }
})

function onSuccess(position){
    position
}

function onError(error){
    if(error.code == 1){
        button.innerText = "Your denied the request"
    }
    else if(error.code == 2){
        button.innerText = "Location not available"
    }
    else{
        button.innerText = "Something went wrong"
    }

    button.setAttribute("disabled", "true");
}