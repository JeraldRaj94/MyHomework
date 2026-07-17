//call back function
let browser="Chrome"
function checkBrowserVersion(cb){
    setTimeout(() => {
    cb(browser);
    },2000); // 2 Second delay

}
   function version(a) {
    console.log("Browser version is:", a)

   }checkBrowserVersion(version)