/*Polarodi Cameras Website JavaScript File*/

//Display welcome message in console
console.log("Welcome to the Polaroid Cameras website!");

/*Contact Form Validation*/

// Get the form element
var form = document.getElementById("contactForm");

//Check if the form exists before adding event listener
if (form) {

//Run validation when the form is submitted
    form.addEventListener("submit", function (event) {

//Stop page from refreshing
        event.preventDefault();

        //Show message to user
        alert("Thank you for contacting us! We will get back to you shortly."); 

        //Reset the form
        form.reset();

    });
}

/*Add to Cart Functionality*/

//Get all the add to cart buttons
var cartBtn = document.querySelectorAll(".cartBtn");

//Check if there are any buttons before adding event listeners
if (cartBtn) {

    //Run function when any button is clicked
    cartBtn.addEventListner("click", function () {

        //Show message to user  
        alert("Item added to cart!");
    });

}
