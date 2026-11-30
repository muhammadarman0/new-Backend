const limit = 5;
const page = 1;

// const getAllUsersFromDB = async () =>{
//     try {
//         const response = await fetch("http://localhost:5500/api/users")
//         console.log(response);

//         const data = await response.json()
//     } catch (error) {
//         console.log(error.message);

//     }
// }

const parnetContainer = document.querySelector("#container");
// console.log(parnetContainer);

const getAllUsersFromDB = async () => {
  try {
    const response = await fetch("http://localhost:5500/api/user");
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const { data } = await response.json();

    console.log(data);

    const getUser = data.map((user) => {
      return `   <div>
        <h1>${user.name}</h1>
        <p>${user.email}</p>
      </div>`;
    });

    parnetContainer.innerHTML = getUser.join(" ");
  } catch (error) {
    console.error("Fetch error:", error);
  }
};
getAllUsersFromDB();
