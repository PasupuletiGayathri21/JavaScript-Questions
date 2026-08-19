let input=prompt("Enter the String");
input=input.split(' ');
let longest=0;
for(let i=1;i<input.length;i++){

    if(input[i].length>input[longest].length){
       longest=i; 
    }

}
console.log(`Longest is ${input[longest]}`);