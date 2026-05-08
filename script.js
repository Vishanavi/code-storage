// Question Data

const questions = {

html:[

{
title:"HTML Text Formatting Tags",

explanation:
"Demonstrates major HTML formatting tags.",

code:`
<!DOCTYPE html>
<html>

<head>
<title>Formatting Tags</title>
</head>

<body>

<h1>Formatting Tags</h1>

<b>Bold Text</b><br>
<i>Italic Text</i><br>
<u>Underline Text</u><br>
<strong>Strong Text</strong><br>
<mark>Marked Text</mark><br>

</body>

</html>
`
},

{
title:"HTML Star Pattern",

explanation:
"Display pyramid pattern using pre tag.",

code:`
<!DOCTYPE html>
<html>

<body>

<pre>

      *
    * * *
  * * * * *
* * * * * * *

</pre>

</body>

</html>
`
},

{
title:"Course Table",

explanation:
"Create course subject table.",

code:`
<!DOCTYPE html>
<html>

<body>

<table border="1" cellpadding="10">

<tr>
<th>Course</th>
<th>Subject</th>
<th>Marks</th>
</tr>

<tr>
<td>MBA</td>
<td>Marketing</td>
<td>70</td>
</tr>

<tr>
<td>MCA</td>
<td>Networking</td>
<td>80</td>
</tr>

</table>

</body>

</html>
`
},

{
title:"Image Hyperlink",

explanation:
"Create image with hyperlink.",

code:`
<!DOCTYPE html>
<html>

<body>

<a href="https://google.com">

<img
src="https://via.placeholder.com/150"
>

</a>

</body>

</html>
`
},

{
title:"Image Map",

explanation:
"Create image map hotspots.",

code:`
<!DOCTYPE html>
<html>

<body>

<img
src="https://via.placeholder.com/400"
usemap="#demoMap">

<map name="demoMap">

<area
shape="rect"
coords="0,0,200,200"
href="https://google.com">

</map>

</body>

</html>
`
}

],

// CSS Questions

css:[

{
title:"Hyperlink Styling",

explanation:
"Style hyperlinks using CSS.",

code:`
<!DOCTYPE html>
<html>

<head>

<style>

a:link{
color:pink;
text-decoration:none;
}

a:visited{
color:green;
}

a:hover{
color:orange;
}

a:active{
color:blue;
}

</style>

</head>

<body>

<a href="#">
Sample Link
</a>

</body>

</html>
`
},

{
title:"Box Shadow",

explanation:
"Create CSS box shadow.",

code:`
<!DOCTYPE html>
<html>

<head>

<style>

.box{

width:200px;

height:100px;

background:skyblue;

box-shadow:
5px 5px 15px black;
}

</style>

</head>

<body>

<div class="box">

</div>

</body>

</html>
`
},

{
title:"Rounded Corners",

explanation:
"Create rounded corner elements.",

code:`
<!DOCTYPE html>
<html>

<head>

<style>

.box{

width:200px;

height:100px;

background:tomato;

border-radius:25px;
}

</style>

</head>

<body>

<div class="box"></div>

</body>

</html>
`
},

{
title:"Newspaper Layout",

explanation:
"Create multi-column newspaper layout.",

code:`
<!DOCTYPE html>
<html>

<head>

<style>

.container{

column-count:3;

column-gap:30px;
}

</style>

</head>

<body>

<div class="container">

Lorem ipsum dolor sit amet
consectetur adipisicing elit.
Lorem ipsum dolor sit amet
consectetur adipisicing elit.

</div>

</body>

</html>
`
},

{
title:"Transition Effect",

explanation:
"Apply smooth transition effects.",

code:`
<!DOCTYPE html>
<html>

<head>

<style>

.box{

width:150px;

height:150px;

background:red;

transition:0.5s;
}

.box:hover{

background:blue;

transform:scale(1.2);
}

</style>

</head>

<body>

<div class="box"></div>

</body>

</html>
`
}

],

// JavaScript Questions

javascript:[

{
title:"Credit Card Validation",

explanation:
"Validate credit card number.",

code:`
<!DOCTYPE html>
<html>

<body>

<input id="card">

<button onclick="validate()">
Validate
</button>

<p id="result"></p>

<script>

function validate(){

let card =
document.getElementById("card").value;

if(card.length === 16){

document.getElementById("result")
.innerHTML = "Valid Card";

}

else{

document.getElementById("result")
.innerHTML = "Invalid Card";

}
}

</script>

</body>

</html>
`
},

{
title:"Form Validation",

explanation:
"Validate email and password.",

code:`
<!DOCTYPE html>
<html>

<body>

<input
type="email"
placeholder="Email"
id="email">

<br><br>

<input
type="password"
placeholder="Password"
id="pass">

<br><br>

<button onclick="validate()">
Validate
</button>

<p id="msg"></p>

<script>

function validate(){

let email =
document.getElementById("email").value;

let pass =
document.getElementById("pass").value;

if(email && pass.length >= 6){

document.getElementById("msg")
.innerHTML = "Valid Input";

}

else{

document.getElementById("msg")
.innerHTML = "Invalid Input";
}
}

</script>

</body>

</html>
`
},

{
title:"Country Capital Match",

explanation:
"Check country and capital.",

code:`
<!DOCTYPE html>
<html>

<body>

<select id="country">

<option>India</option>
<option>USA</option>

</select>

<select id="capital">

<option>Delhi</option>
<option>Washington</option>

</select>

<button onclick="check()">
Check
</button>

<p id="answer"></p>

<script>

function check(){

let c =
document.getElementById("country").value;

let cap =
document.getElementById("capital").value;

if(
c === "India" &&
cap === "Delhi"
){

document.getElementById("answer")
.innerHTML = "Correct";

}

else{

document.getElementById("answer")
.innerHTML = "Wrong";
}
}

</script>

</body>

</html>
`
},

{
title:"Simple Calculator",

explanation:
"Perform addition.",

code:`
<!DOCTYPE html>
<html>

<body>

<input id="num1">

<input id="num2">

<button onclick="add()">
Add
</button>

<p id="result"></p>

<script>

function add(){

let a =
Number(document.getElementById("num1").value);

let b =
Number(document.getElementById("num2").value);

document.getElementById("result")
.innerHTML = a+b;
}

</script>

</body>

</html>
`
},

{
title:"Running Clock",

explanation:
"Display live running clock.",

code:`
<!DOCTYPE html>
<html>

<body>

<h1 id="clock"></h1>

<script>

setInterval(()=>{

document.getElementById("clock")
.innerHTML =
new Date().toLocaleTimeString();

},1000);

</script>

</body>

</html>
`
}

],

// PHP Questions

php:[

{
title:"PHP Session",

explanation:
"Maintain session using PHP.",

code:`
<?php

session_start();

$_SESSION["username"]="Admin";

echo "Session Created";

?>
`,

output:
`Session Created`
},

{
title:"PHP Cookies",

explanation:
"Write and retrieve cookies.",

code:`
<?php

setcookie(
"user",
"Admin",
time()+3600
);

echo "Cookie Stored";

?>
`,

output:
`Cookie Stored`
},

{
title:"Page View Counter",

explanation:
"Count page refreshes.",

code:`
<?php

session_start();

if(
!isset($_SESSION['count'])
){

$_SESSION['count']=1;

}

else{

$_SESSION['count']++;
}

echo $_SESSION['count'];

?>
`,

output:
`1
2
3
4`
},

{
title:"Date Time Cookie",

explanation:
"Store current date-time.",

code:`
<?php

$date = date("Y-m-d H:i:s");

setcookie(
"lastVisit",
$date,
time()+3600
);

echo $date;

?>
`,

output:
`2026-01-12 10:30:00`
},

{
title:"Book Database",

explanation:
"Connect PHP with MySQL.",

code:`
<?php

$conn = mysqli_connect(
"localhost",
"root",
"",
"library"
);

if($conn){

echo "Connected";

}

?>
`,

output:
`Connected`
}

],

// React Questions

react:[

{
title:"Functional Component",

explanation:
"Display personalized message.",

code:`
function Welcome(props){

return(

<h1>
Hello {props.name}
</h1>

);

}
`,

output:
`Hello Student`
},

{
title:"Class Counter",

explanation:
"Increase and decrease counter.",

code:`
class Counter extends React.Component{

state = {
count:0
};

render(){

return(

<div>

<h1>
{this.state.count}
</h1>

</div>

);

}

}
`,

output:
`Counter Displayed`
},

{
title:"Functional Counter",

explanation:
"Counter with reset button.",

code:`
const [count,setCount]
= useState(0);
`,

output:
`Counter Updated`
},

{
title:"Running Clock",

explanation:
"Display current time.",

code:`
setInterval(()=>{

console.log(
new Date()
);

},1000);
`,

output:
`Live Clock Running`
},

{
title:"Form State Update",

explanation:
"Update state using form.",

code:`
const [name,setName]
= useState("");
`,

output:
`State Updated`
}

]

};

// Open Category

function openCategory(category){

document
.getElementById("homePage")
.classList.add("hidden");

document
.getElementById("questionPage")
.classList.remove("hidden");

document
.getElementById("categoryTitle")
.innerHTML =
category.toUpperCase()
+ " Questions";

const container =
document.getElementById(
"questionsContainer"
);

container.innerHTML="";

questions[category]
.forEach((q,index)=>{

let outputHTML="";

// Live Preview
if(
category==="html" ||
category==="css" ||
category==="javascript"
){

outputHTML=
`
<h4 class="output-title">
Output:
</h4>

<iframe
class="live-preview">
</iframe>
`;
}

// Text Output
else{

outputHTML=
`
<h4 class="output-title">
Expected Output:
</h4>

<div class="output-box">
${q.output}
</div>
`;
}

container.innerHTML +=

`
<div class="question-card">

<h3>
${index+1}.
${q.title}
</h3>

<p>
${q.explanation}
</p>

<div class="code-container">

<button
class="copy-btn"
onclick="copyCode(this)">

Copy

</button>

<pre class="code-box">
${escapeHTML(q.code)}
</pre>

</div>

${outputHTML}

</div>
`;
});

// Render iframe output

if(
category==="html" ||
category==="css" ||
category==="javascript"
){

const frames =
document.querySelectorAll(
".live-preview"
);

frames.forEach((frame,i)=>{

const doc =
frame.contentDocument ||
frame.contentWindow.document;

doc.open();

doc.write(
questions[category][i].code
);

doc.close();

});
}

}

// Back Function

function goBack(){

document
.getElementById("homePage")
.classList.remove("hidden");

document
.getElementById("questionPage")
.classList.add("hidden");
}

// Copy Code

function copyCode(btn){

const code =
btn.nextElementSibling
.innerText;

navigator.clipboard
.writeText(code);

btn.innerHTML="Copied!";

setTimeout(()=>{

btn.innerHTML="Copy";

},2000);
}

// Escape HTML

function escapeHTML(text){

return text
.replace(/</g,"&lt;")
.replace(/>/g,"&gt;");
}