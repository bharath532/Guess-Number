function Result({ SecretNum, term }) {
    let result;
    if (term) {
        if (term > SecretNum) {
            result = "Higher"
        }
        else if (term < SecretNum) {
            result = "Lower"
        }
        else if (term == SecretNum) {
            result = " You  Got It!"
            alert("Your Correctly Guessed")
        }
        else {
            result = "Invaild Inputs"
        }
    }
    return (
        <>
            <h3>You Guessed:{result}</h3>
        </>
    )

}

export default Result;