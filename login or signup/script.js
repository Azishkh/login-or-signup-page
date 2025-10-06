var x = document.getElementById("login");
var y = document.getElementById("signup");
var z = document.getElementById("btn");

function signup() {
    x.style.left = "-400px";
    y.style.left = "50px";
    z.style.left = "110px";
}

function login() {
    x.style.left = "50px";
    y.style.left = "450px";
    z.style.left = "0";
}


document.getElementById('login').addEventListener('submit', function(event) {
    event.preventDefault(); 
    alert('Login form submitted!');
    
});

document.getElementById('signup').addEventListener('submit', function(event) {

   
    event.preventDefault();
    alert('Signup form submitted!');
   
});