function calculateResult() {

    let s1 = Number(document.getElementById("sub1").value);
    let s2 = Number(document.getElementById("sub2").value);
    let s3 = Number(document.getElementById("sub3").value);
    let s4 = Number(document.getElementById("sub4").value);
    let s5 = Number(document.getElementById("sub5").value);

    // Validation
    if (
        s1 === "" || s2 === "" || s3 === "" ||
        s4 === "" || s5 === ""
    ) {
        document.getElementById("result").innerHTML =
        "Please enter all subject marks.";
        return;
    }

    if (
        s1 < 0 || s1 > 100 ||
        s2 < 0 || s2 > 100 ||
        s3 < 0 || s3 > 100 ||
        s4 < 0 || s4 > 100 ||
        s5 < 0 || s5 > 100
    ) {
        document.getElementById("result").innerHTML =
        "Marks should be between 0 and 100.";
        return;
    }

    let total = s1 + s2 + s3 + s4 + s5;
    let average = total / 5;

    let grade = "";
    let result = "PASS";

    // Fail if any subject below 35
    if (s1 < 35 || s2 < 35 || s3 < 35 || s4 < 35 || s5 < 35) {
        result = "FAIL";
        grade = "FAIL";
    }
    else {

        if (average >= 90) {
            grade = "A";
        }
        else if (average >= 75) {
            grade = "B";
        }
        else if (average >= 60) {
            grade = "C";
        }
        else if (average >= 40) {
            grade = "D";
        }
        else {
            grade = "FAIL";
            result = "FAIL";
        }
    }

    document.getElementById("result").innerHTML =
        `
        <p>Total : ${total}</p>
        <p>Average : ${average.toFixed(2)}</p>
        <p>Grade : ${grade}</p>
        <p>Result : ${result}</p>
        `;
}