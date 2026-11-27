// script.js - the JavaScript of LifeX (search and login)
// every page loads this file, but each function runs only when it is called


// ---------- search (explore page) ----------

// runs every time a key is released in the search box
function searchPlaces() {
    var word = document.getElementById("search").value.toLowerCase();
    var places = document.getElementsByClassName("place");   // all the small links
    var count = 0;
    var message = "";

    // check the places one by one
    for (var i = 0; i < places.length; i++) {
        var text = places[i].innerText.toLowerCase();

        if (word != "" && text.indexOf(word) != -1) {
            places[i].style.display = "inline-block";   // show this place
            count = count + 1;
        } else {
            places[i].style.display = "none";           // hide this place
        }
    }

    if (word == "") {
        message = "Type a name, an area or a city, for example Zirakpur.";
    } else if (count == 0) {
        message = "No places found. Try another word.";
    } else {
        message = count + " places found";
    }
    document.getElementById("count").innerText = message;
}


// ---------- login ----------
// the browser keeps small pieces of text with localStorage:
// setItem saves, getItem reads, removeItem deletes

// sign up: save the new account
function signUp() {
    var name = document.getElementById("signName").value;
    var email = document.getElementById("signEmail").value.toLowerCase();
    var pass = document.getElementById("signPass").value;

    if (name == "" || email == "" || pass == "") {
        alert("Please fill all the boxes.");
    } else if (email.indexOf("@") == -1) {
        alert("Please write a correct email.");
    } else if (pass.length < 6) {
        alert("Password must have at least 6 characters.");
    } else {
        localStorage.setItem("userName", name);
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userPass", pass);
        localStorage.setItem("loggedIn", name);
        alert("Account created. Welcome " + name + "!");
        window.location.href = "index.html";
    }
}

// login: compare with the saved account
function logIn() {
    var email = document.getElementById("loginEmail").value.toLowerCase();
    var pass = document.getElementById("loginPass").value;
    var savedEmail = localStorage.getItem("userEmail");
    var savedPass = localStorage.getItem("userPass");

    if (savedEmail == null) {
        alert("No account found. Please sign up first.");
    } else if (email == savedEmail && pass == savedPass) {
        var name = localStorage.getItem("userName");
        localStorage.setItem("loggedIn", name);
        alert("Welcome back, " + name + "!");
        window.location.href = "index.html";
    } else {
        alert("Wrong email or password.");
    }
}

// logout
function logOut() {
    localStorage.removeItem("loggedIn");
    alert("You are logged out.");
    window.location.href = "index.html";
}

// shows "Hi, name" on the navbar button when someone is logged in
function showUser() {
    var name = localStorage.getItem("loggedIn");
    var status = document.getElementById("status");   // only the login page has this

    if (name != null) {
        document.getElementById("loginBtn").innerText = "Hi, " + name;
        if (status != null) {
            status.innerText = "You are logged in as " + name + ".";
        }
    }
}

showUser();
