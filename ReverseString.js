let String=prompt("enter the string you want to reverse");
let reverseStr="";
for ( let i=String.length-1;i>=0;i--){
    reverseStr=reverseStr+String[i];
}
console.log(`Reversed string is ${reverseStr}`);