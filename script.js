function calculateAge(){
let Day=document.getElementById("day").value;
let Month=document.getElementById("month").value;
let Year=document.getElementById("year").value;

if(!Day||!Month||!Year){
    document.getElementById("result").innerHTML="Please fill all the fields";
    return;
}
if(Day>31||Day==0||Month>12||Month==0||Year<=0||Year<1950){
    document.getElementById("result").innerHTML="Please enter a valid date";
    return;
}

let Dob=new Date(Year,Month-1,Day);
let today=new Date();


let yearage=today.getFullYear()-Dob.getFullYear();
let monthage=today.getMonth()-Dob.getMonth();
let dayage=today.getDate()-Dob.getDate();


if(dayage<0){
    monthage--;
    dayage+=new Date(today.getFullYear(),today.getMonth(),0).getDate();
}
if(monthage<0){
    yearage--;
    monthage+=12;
}
if(yearage<0){
    document.getElementById("result").innerHTML="Not born yet";
    return;
}

document.getElementById("result").innerHTML="You are "+yearage+" years "+monthage+" months and "+dayage+" days old";
}
