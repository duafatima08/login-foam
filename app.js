let users = [
    {
        username: "dua",
        password: "123"
    },
    {
        username: "ali",
        password: "456"
    },
    {
        username: "fatima",
        password: "789"
    },
    {
        username: "ahmed",
        password: "101"
    },
    {
        username: "sara",
        password: "202"
    }
];

function loginUser() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let isFound = false;

    for (let i = 0; i < users.length; i++) {

        if (username == users[i].username && password == users[i].password) {
            isFound = true;
            break;
        }

    }

    if (username == "" || password == "") {
        alert("Please fill all fields!");
    }
    else if (isFound == true) {
        alert("Congralutions! Login Successfully!");
    }
    else {
        alert("Login Unsuccessful!");
    }

}