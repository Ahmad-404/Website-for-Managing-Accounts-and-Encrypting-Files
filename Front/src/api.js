const API = 'http://127.0.0.1:8000/api/customers/';

// Sends a request with the token from sign-in, so the server knows who is asking.
export const authFetch = async(path, options = {}) => {
  const response = await fetch(API + path, {
    ...options,
    headers: {
      ...options.headers,
      'Authorization': 'Token ' + localStorage.getItem('token')
    }
  });

  // The server does not accept the token any more, so sign in again.
  if(response.status === 401){
    localStorage.clear();
    window.location.href = '/';
  }

  return response;
};
