const socket = io();

let username = "";

function joinChat(){

    const nameInput =
        document.getElementById("username");

    const passInput =
        document.getElementById("password");

    const name =
        nameInput.value.trim();

    const password =
        passInput.value.trim();

    if(!name || !password){

        alert("Введите имя и пароль");

        return;
    }

    username = name;

    localStorage.setItem("username", name);

    document.getElementById("login")
        .classList.add("hidden");

    document.getElementById("chat")
        .classList.remove("hidden");

    document.getElementById("currentUser")
        .innerText = username;
}

function sendMessage(){

    const input =
        document.getElementById("messageInput");

    const text =
        input.value.trim();

    if(!text) return;

    const data = {

        username: username,

        message: text
    };

    socket.emit("chat message", data);

    input.value = "";
}

socket.on("chat message",(data)=>{

    const messages =
        document.getElementById("messages");

    const div =
        document.createElement("div");

    div.classList.add("message");

    if(data.username === username){

        div.classList.add("mine");

    }else{

        div.classList.add("other");
    }

    div.innerHTML = `
        <div class="username">
            ${data.username}
        </div>

        <div>
            ${data.message}
        </div>
    `;

    messages.appendChild(div);

    messages.scrollTop =
        messages.scrollHeight;
});

document.addEventListener("keypress",(e)=>{

    if(e.key === "Enter"){

        sendMessage();
    }
});