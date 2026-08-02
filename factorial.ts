function factorial(n: number): number {
    if(n<0) {
        console.log("Invalid input")
        return -1}
        let a=1
        for (let i=1; i<=n; i++){
            a*=i

        }
        return a

    }
    console.log(factorial(5))
    console.log(factorial(2))
