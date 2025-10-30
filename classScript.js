document.getElementById("changeP").innerHTML="0";
document.getElementById("addButton").innerHTML="Add 1";

//Add Button
document.getElementById("addButton").addEventListener("click",function(){
    let a=parseInt(document.getElementById("changeP").innerHTML);
    a=a+1;
    document.getElementById("changeP").innerHTML=a;
});

//Multiply Button
document.getElementById("multButton").addEventListener("click",function(){
    let b = "element";
    for(let a=1; a<= 10; a++){
        document.getElementById(b+a).innerHTML = parseInt(document.getElementById("changeP").innerHTML)*a;
    }
});

//Binary Button
document.getElementById("binaryButton").addEventListener("click",function(){
    let c = convertToBinary(parseInt(document.getElementById("changeP").innerHTML));
    document.getElementById("binary").innerHTML = c;
});

//binary function
function convertToBinary(num){//0
    let bi = '';
    let difference = [];
    difference.push(num);
    if(isNaN(difference[0]) == false){//1.1
        let binary = [];
            if(num == 0){//2
                binary.push(num);
            } else {//3
                while(num != 0){4
                    binary.push(num%2);
                    while (num%2 != 0){//5
                        num--;
                    }//5
                    num = num/2;
                }//4
            }//3
            binary.reverse();
            for(let b = 0; b < binary.length; b++){//6
                bi += binary[b]
            }//6
            return bi;
    }
}//0
