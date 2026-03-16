function camelize(SnakeString) {
    const stringWithoutDashes = SnakeString.split('-')
    const camelizedString = stringWithoutDashes.map((text)=> text.charAt(0).toUpperCase() + text.slice(1))
    console.log(camelizedString.join(""));
    return
    
}

