const getUser = async () => {

    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    console.log(response,"res");

    const data = await response.json(); //converting into jason
    console.log(data,"data");
};
// getUser();

// const createUser = async () => {
//     const response = await fetch('https://jsonplaceholder.typicode.com/users', {
//         method: 'POST',  // change to POST
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             name: 'Raman',
//             username: 'Raman8848',
//             email: 'homeboy@example.com'
//         })
//     });

//     console.log(response, "response");
//     const data = await response.json();
//     console.log(data, "data");
// };

// createUser();

const getuser= async () =>{
    const response = await fetch("https://jasonplaceholder.typicode.com/users",{
        method : 'POST',
        heders:{ 
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: 'Homeboy',
            username: 'home8848',
            address: 'usa'
        })
    });


    console.log(response,"response");
    const data = await response.json();
    console.log(data,'data');
};
    getUser();