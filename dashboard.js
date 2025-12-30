firebase.auth().onAuthStateChanged((user)=>{
if(user){
    let uid = user.uid;
    firebase.database().ref("ECOM(2)").child("users").child(uid).get()
    .then((snap)=>{
    const user = snap.val(); //convert to json 
    document.getElementById("name").innerText = user.name;
    document.getElementById("email").innerText = user.email;
    document.getElementById("password").innerText = user.password;
    document.getElementById("number").innerText = user.number;
    document.getElementById("dob").innerText = user.DOB;
    document.getElementById("img").src = user.imgUrl;
    })
}
else{
    window.location.href = "login.html";
}

})