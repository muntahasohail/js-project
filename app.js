// CHAPTER (21-25)
document.writeln("<h2> CHAPTER (21-25)</h2>")
// Q1
var first = prompt("Enter Your First Name :" , "Muntaha")
var last = prompt("Enter Your Last Name :" , "Sohail")
var full = first + last
document.writeln("Hello! " +full+ "<br><br>")
// Q2
var model = prompt("Enter your favourite mobile model : " ,"Samsung gaaxy S23 Ultra")
var fav = model.length
document.writeln(fav+"<br><br>")
// Q3
var card = "Pakistani"
var text = card.indexOf("n")
document.writeln("Index of letter 'n' = "+text+ "<br><br>")
// Q4
var card = "Hello World!"
var text = card.lastIndexOf("l")
document.writeln(" last Index of letter 'l' = "+text+ "<br><br>")
// Q5
var word = "Pakistani"
var  find = word.charAt("3")
document.writeln("The character at index 3 is : "+find+"<br><br>" )
// Q6
var first = prompt("Enter Your First Name :" , "Muntaha")
var last = prompt("Enter Your Last Name :" ,"Sohail")
var full = first.concat(" " + last)
document.writeln("Hello! " +full+ "<br><br>")
// Q7
var city = "Hyderabad"
var cap = city.replace("Hyder" , "Islam")
document.writeln(cap+ "<br><br>")
// Q8
var message = "Ali and Sami are best friends. They play cricket and football together."
var newmessage = message.replace(/and/g , "&")
document.writeln(newmessage+ "<br><br>")
// Q9
var s ="472"
var t = Number(s)
document.writeln("Value :" +s+ "<br>")
document.writeln("Type : String <br>")
document.writeln("Value :" +t+ "<br>")
document.writeln("Value : Number <br><br>")
// Q10
var dryfruits = "CashewNuts"
var upper = dryfruits.toUpperCase()
document.writeln("User Input : "+dryfruits+ "<br>")
document.writeln("Upper Case : "+upper+"<br><br>")
// Q11
var course = prompt("Enter Text")
 var firstChar = course.slice(0, 1);
 var otherChars = course.slice(1);
 var firstChar = firstChar.toUpperCase();
 var otherChars = otherChars.toLowerCase();
 var title = firstChar + otherChars;
 document.writeln("User Input : "+course+ "<br>")
document.writeln("Title Case : "+title+"<br><br>")
// Q12
var num = 35.36
var str = num.toString()
var x = str.replace("." , "")
document.writeln("Number : "+num+"<br>")
document.writeln("Result :"+x+ "<br><br>")
// Q13
var username = prompt("Enter Username")
for(var i=0; i<username.length; i++){
    var code = username.charCodeAt(i);
    if (code===33||code===44||code===46||code===64) {
        prompt("Enter a Valid Username")
    }
}
// Q14
var bakery = ["cake", "apple pie", "cookie", "chips", "patties"];
var search = prompt("Enter the food you want to order: ");
var lower = search.toLowerCase();

for (var a = 0; a < bakery.length; a++) {
    if (bakery[a].toLowerCase() === lower) {
        document.writeln("This item is available in our bakery <br><br>");
        break; 
    }
    if (a === bakery.length - 1) {
        document.writeln("Sorry! This item is not available<br><br>");
    }
}
// Q15
// Q16
var university = "University of Karachi";
var arr = university.split("");
for (var i = 0; i < arr.length; i++) {
    document.write(arr[i] + "<br>");
}
// Q17
var city = "Palestine"
var newcity = city.charAt("8")
document.writeln("User input : "+city+"<br>")
document.writeln("Last Character of input  : "+newcity+"<br><br>")
// Q18
var story = "The quick brown fox jumps over the lazy dog"

// Convert string to lowercase to make search case-insensitive
var lowerStr = story.toLowerCase();

// Split the string into words
var words = lowerStr.split(" ");

// Initialize counter
var count = 0;

// Loop through words to count occurrences of "the"
for (var i = 0; i < words.length; i++) {
    if (words[i] === "the") {
        count++;
    }
}
document.write("The word 'the' occurs " + count + " times in the string.");
