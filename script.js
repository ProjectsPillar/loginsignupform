// Let's first import all pages

const loginForm=document.getElementById("loginForm");
const signupForm=document.getElementById("signupForm");
const showSignup=document.getElementById("showSignup");  // this signup form works when user does not have account yet!!
const showLogin=document.getElementById("showLogin");


showSignup.addEventListener("click", (e)=> {
    e.preventDefault();
    loginForm.classList.remove("active");
    signupForm.classList.add("active"); // means when signup button is clicked we move from login page to signup page
});
// similarily lets do the same for showLogin..

showLogin.addEventListener("click", (e)=> {
    e.preventDefault();
    signupForm.classList.remove("active");
    loginForm.classList.add("active"); // means when login button is clicked we move from signup page to login page
});


loginForm.addEventListener("submit", (e)=> {
    e.preventDefault();
    alert("Login Successful!!");
});

signupForm.addEventListener("submit", (e)=> {
    e.preventDefault();
    alert("Signup Successful!!");
});

// the above code is for login page 
// Now let's create a signup page too...

//Now lets create same working for signup page tooo...