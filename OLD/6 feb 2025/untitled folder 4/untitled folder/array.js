let arr1 = [100, 200, 300, 400, 500];
let new_arr = arr1.map((element,index)=>{
    return element*100;

}).filter((element,index)=>{
    return element>=300;

}) .reduce((firstElement,nextElement)=>{
    return firstElement + nextElement;
}, 800);
console.log(new_arr)