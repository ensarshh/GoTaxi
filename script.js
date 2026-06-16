const bookingForm = document.getElementById("bookingForm");

if(bookingForm){

  bookingForm.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Rezervimi u dërgua me sukses!");

    bookingForm.reset();

  });

}

/* HEADER EFFECT */

window.addEventListener("scroll", () => {

  const header = document.querySelector("header");

  if(window.scrollY > 50){

    header.style.background = "#081423";

  }else{

    header.style.background = "rgba(8,20,35,0.75)";

  }

});

