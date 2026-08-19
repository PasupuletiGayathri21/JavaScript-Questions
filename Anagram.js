let input1=prompt("Enter the String");
let input2=prompt("Enter the String");
function Anagram(input1,input2){
    input1=input1.toLowerCase();
    input2=input2.toLowerCase();
    if(input1.length!== input2.length){
        return "not anagram";
    }
    if(input1.split('').sort().join()==input2.split('').sort().join()){
        return "anagram";
    }
    else{
        return "Not Anagram";
    }
}
console.log(Anagram(input1,input2));