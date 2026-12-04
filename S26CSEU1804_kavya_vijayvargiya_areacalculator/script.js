// this function runs when the button is clicked
function calculateArea() {

  // get the values typed in the input boxes
  var length = document.getElementById("length").value;
  var width = document.getElementById("width").value;

  // check if the boxes are empty or not numbers
  if (length === "" || width === "" || isNaN(length) || isNaN(width)) {
    document.getElementById("result").innerHTML = "Please enter valid numbers!";
    return;
  }

  // area = length x width
  var area = length * width;

  // show the answer on the page
  document.getElementById("result").innerHTML = "Area of the rectangle = " + area;
}
