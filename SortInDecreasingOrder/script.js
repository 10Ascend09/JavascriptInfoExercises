let arr = [5,2,1,-10,8]

arr.sort
function reverseSortArray(arr) {
    arr.sort((a,b)=> b - a)
    
}
console.log(arr);
reverseSortArray(arr);
console.log(arr);

