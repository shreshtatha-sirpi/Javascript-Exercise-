let functionsArray = [];

for (let i = 0; i < 5; i++) {
    functionsArray.push(function () {
        console.log(i);
    });
}

functionsArray[0]();
functionsArray[1]();
functionsArray[2]();
