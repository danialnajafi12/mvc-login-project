function login(){

    let username=document.getElementById("username").value;
    let password=document.getElementById("password").value;

    let user=new User(username,password);

    if(user.username=="" || user.password==""){

        alert("Please enter username and password");

    }else{

        alert("Welcome " + user.username);

    }

}