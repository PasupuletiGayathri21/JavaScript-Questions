let input=prompt("Enter the String");
let reverseStr="";
for ( let i=input.length-1;i>=0;i--){
    reverseStr=reverseStr+input[i];
}
if(input==reverseStr){
    console.log("Palindrome");
}
else{
    console.log("Not Palindrome");
}