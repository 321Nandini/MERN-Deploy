// export const CURRENT_USER_ID =
//   JSON.parse(localStorage.getItem("currentUser"))?._id;


export const CURRENT_USER = JSON.parse(
  localStorage.getItem("mongoUser")
);

export const CURRENT_USER_ID = CURRENT_USER?._id;