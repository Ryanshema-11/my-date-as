let input = document.querySelector("input");

let button = document.querySelector("button");

let list = document.getElementById("list");

button.onclick = function() {

    let item = input.value;

    list.innerHTML +=
    "<li>" +
    item +
    " <button onclick='deleteItem(this)'>Delete</button>" +
    "</li>";
    
     input.value = "";

};

function deleteItem(button){

    button.parentElement.remove();

}