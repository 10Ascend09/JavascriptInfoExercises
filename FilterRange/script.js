function filterRange(ListOfNumbers, floorNumber, ceilNumber) {
    let filteredNumbers = ListOfNumbers.filter(
        (numberFromList) => {
            if (numberFromList >= floorNumber && numberFromList <= ceilNumber) {
                return true
            }
        
        }
    )
    
    return filteredNumbers
}
console.log(filterRange([1,2,3,4,5,6,7,8],2,6));
