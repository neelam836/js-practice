// function greet(name){
//     console.log("hello " + name);
// }
// greet("neelam");

// function greet(name,callback){
//     console.log("hello " + name);
//     callback();
// }
// function sayThanks(){
//     console.log("Thank you for your time!");
// }
// greet("neelam", function(){
//     console.log("This is a callback function!");
//     sayThanks();
    // });



function doMath(a, b, callback) {
  console.log("Doing math...");
  callback(a, b);
}



doMath(4, 5, function (a, b) {
  console.log("Result:", a + b);
});

function add(x, y) {
  console.log("Adding:", x + y);
}
doMath(5, 5, add);

doMath(4, 5, (a, b) => {
  console.log("Result:", a * b);
});