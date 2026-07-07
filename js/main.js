function grade(){
    let a = document.getElementById("getdata").value;
    if(a>=80 && a<=89){
        document.getElementById("outputshow").innerText="A+"
    }
    else if(a>=70 && a<=79){
        document.getElementById("outputshow").innerText="A"
    }
    else if(a>=60 && a<=69){
        document.getElementById("outputshow").innerText="A-"
    }
    else if(a>=50 && a<=59){
        document.getElementById("outputshow").innerText="B"
    }
    else if(a>=40 && a<=59){
        document.getElementById("outputshow").innerText="C"
    }
    else if(a>=33 && a<=39){
        document.getElementById("outputshow").innerText="D"
    }
    else if(a>=0 && a<=32){
        document.getElementById("outputshow").innerText="F"
    }
    else{
        document.getElementById("outputshow").innerText="Error"
    }
}