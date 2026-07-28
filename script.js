
var cancelbutton = document.getElementById("cancel-button")
var overr = document.getElementById("over")
var popp = document.getElementById("pop")
var pluse = document.getElementById("pluss")

function change() {
  overr.style.display = "block";
  popp.style.display = "block";
  pluse.style.display = "none";


}

function main(){
  
  if(inp1.value.trim() === "" || inp2.value.trim() === "" || inp3.value.trim() === "" ){
    alert("Enter all the login details ")
  }
  else{
   loginpage.style.display="none";
   page.style.display="block"
  }
}

cancelbutton.addEventListener("click", function () {
  overr.style.display = "none";
  popp.style.display = "none";
  pluse.style.display = "block";
})


var bookcontainer = document.getElementById("contn")
var booktitle = document.getElementById("book-title")
var bookauthor = document.getElementById("book-author")
var bookdes = document.getElementById("book-des")
var popupbutton = document.getElementById("popbut")
var messagee = document.getElementById("message-1")


popupbutton.addEventListener("click", function () {


  if (
    booktitle.value.trim() === "" ||
    bookauthor.value.trim() === "" ||
    bookdes.value.trim() === ""
  ) {
    alert("Please fill all the details before adding the book.");
    return;
  }


  var div = document.createElement("div")
  div.setAttribute("class", "book-container")
  div.innerHTML = `<h2 style="text-align:center;">${booktitle.value}</h2>
            <h4 style="text-align:center;">${bookauthor.value}</h4>
            <p>${bookdes.value}</p>
            <button onclick="deletebook(event)">Delete</button>`
  bookcontainer.append(div)

  booktitle.value = "";
  bookauthor.value = "";
  bookdes.value = "";



  overr.style.display = "none";
  popp.style.display = "none";
  pluse.style.display = "block";
  messagee.style.display = "none";


})

function deletebook(event) {
  event.target.parentElement.remove()
  let books = document.querySelectorAll(".book-container");
  if(books.length === 0){
    
  messagee.style.display="block";
  }
}




