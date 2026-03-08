function sendMessage(){

let input = document.getElementById("messageInput")
let chatBox = document.getElementById("chatBox")

if(input.value !== ""){

let newMsg = document.createElement("p")
newMsg.classList.add("msg")

newMsg.textContent = "You: " + input.value

chatBox.appendChild(newMsg)

input.value = ""

chatBox.scrollTop = chatBox.scrollHeight

}

}