/* 
{
  Server Response Errors structure looks something like this....
  data: {
    message: "Server Error"
  },

  status: 500,

  statusText: "Internal Server Error",

  headers: {},

  config: {}
}
*/

export const showDevelopmentErrorMessages = (error) => {
  if (import.meta.env.VITE_DEVELOPMENT_MODE === true) {
    if(error.response) {
      console.log("Server response http status: ", error.response.status);
      console.log("Server response data: ", error.response.data);
    } else if(error.request) {
      console.log("Something went wrong with your request: ", error.request);
    } else {
      console.log('Error: ', error.message);
    }
  } else {
    console.log("App is in Production Mode.");
  }
}