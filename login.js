firebase.auth().onAuthStateChanged((user)=>{
if(user){
    window.location.href = "dasboard.html";
}
})
function login(event){
    event.preventDefault()
    // access the values 
let email = document.getElementById("emailInput").value;
let password = document.getElementById("passwordInput").value;

// signup user here 
const auth = firebase.auth();
auth.signInWithEmailAndPassword(email,password)
.then(()=>{
alert("login success!");
window.location.href = "./dasboard.html"
})
}
