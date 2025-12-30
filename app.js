

firebase.auth().onAuthStateChanged((user)=>{
    // firebase.auth().signOut();
if(user && !isSigningUp){
    window.location.href = "dasboard.html";
}
})

let imgUrl = "";
function register(event){
    event.preventDefault(); //stop page to reload
      
    // access the values 
let email = document.getElementById("emailInput").value;
let password = document.getElementById("passwordInput").value;
let name = document.getElementById("nameInput").value;
let number = document.getElementById("numberInput").value;
let dob = document.getElementById("dobInput").value;
let file = document.getElementById("fileInput").files[0];

// signup user here 
const auth = firebase.auth();
auth.createUserWithEmailAndPassword(email,password)
.then(async(userData)=>{
let uid = userData.user.uid;
 await uploadToCloudinary(file);
 console.log(imgUrl)
const user = {
    name:name,
    email:email,
    password:password,
    number:number,
    DOB:dob,
    imgUrl:imgUrl,
}
const database = firebase.database();
await database.ref("ECOM(2)").child("users").child(uid).set(user);
// await firebase.auth().signOut();

alert("signUp success!");
window.location.href = "./login.html";
})
}
async function uploadToCloudinary(file){
    const formdata = new FormData();
formdata.append("file", file);
formdata.append("upload_preset", "project-3");

const requestOptions = {
  method: "POST",
  body: formdata,
  redirect: "follow"
};

await fetch("https://api.cloudinary.com/v1_1/dzvyaksk9/image/upload", requestOptions)
  .then((response) => response.json())
  .then( (result) => {
    console.log(result)
    imgUrl = result.secure_url;
  })
  .catch((error) => console.error(error));
}