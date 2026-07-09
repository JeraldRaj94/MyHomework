let browserName="Chrome"
function launchBrowser() {
if(browserName == "chrome"){
    let browserName="Edge"
console.log("The browser is",browserName)
}
else{
    console.log("no browser found")
}        
}
launchBrowser()
console.log("The browser is",browserName)


//switch
function runTests()
{
let testType = "smoke"
switch (testType) {
    case smoke:
        console.log("smoke testing");
        break;
    case sanity:
        console.log("sanity testing");
        break;
    case regression:
        console.log("regression testing");
        break;
           
    default:
        console.log("smoke testing");
        
        break;
}

}