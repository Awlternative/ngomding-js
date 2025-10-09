var nameError = document.getElementById('fullname-error');
var phoneError = document.getElementById('phone-error');
var emailError = document.getElementById('email-error');
var messageError = document.getElementById('message-error');
var submitError = document.getElementById('submit-error');

function validateName(){
    var name = document.getElementById('fullname').value;

    if(name.length == 0){
        nameError.innerHTML = 'Full name is required';
        return false;
    }
    nameError.innerHTML = "<i class='fas fa-check-circle'></i>";
    return true;
}

function validatePhone(){
    var phone = document.getElementById('phone').value;

    if(phone.length == 0){
        phoneError.innerHTML = 'Phone number is required';
        return false;
    }
    if(phone.length !== 12){
        phoneError.innerHTML = 'Phone number must be 12 digits';
        return false;
    }
    if(!phone.match(/^[0-9]{12}$/)){
        phoneError.innerHTML = 'Only digits';
        return false;
    }
    phoneError.innerHTML = "<i class='fas fa-check-circle'></i>";
    return true;
}

function validateEmail(){
    var email = document.getElementById('email').value;

    if(email.length == 0){  
        emailError.innerHTML = 'Email is required';
        return false;
    }
    if(!email.match(/^[A-Za-z\._\-[0-9]*[@][A-Za-z]*[\.][a-z]{2,4}$/)){
        emailError.innerHTML = 'Email Invalid';
        return false;
    }
    emailError.innerHTML = "<i class='fas fa-check-circle'></i>";
    return true;
}

function validateMessage(){
    var message = document.getElementById('message').value;
    var required = 30;
    var left = required - message.length;   
    if(left > 0){
        messageError.innerHTML = left + ' more characters required';
        return false;
    }
    messageError.innerHTML = "<i class='fas fa-check-circle'></i>";
    return true;
}

function validateForm(){
    if(!validateName() || !validatePhone()|| !validateEmail() || !validateMessage()){
        submitError.style.display = 'block';
        submitError.innerHTML = "Please fill all fields correctly";
        setTimeout(function(){submitError.style.display = "none";}, 5000)
        return false;
    }
}