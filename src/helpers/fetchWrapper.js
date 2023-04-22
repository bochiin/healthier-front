import { useAuthStore } from '../stores/auth.store';

export const fetchWrapper = {
    get: request('GET'),
    post: request('POST'),
    put: request('PUT'),
    delete: request('DELETE')
}

function request(method) {
    return async (url, body) => {
        const requestOptions = {
            method,
            headers: authHeader(url)
        }

        if(body) {
            requestOptions.headers['Content-Type'] = 'application/json';
            requestOptions.body = JSON.stringify(body);
        }

        const response = await fetch(url, requestOptions);
        return handleResponse(response);
    }
}

async function handleResponse(response) {
    console.log(response)
    console.log(response.body)

    const isJson = response.headers?.get('content-type')?.includes('application/json');
    const data = isJson ? await response.json() : null;

    if(!response.ok) {
        const { user, logout } = useAuthStore()
        
        // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
        if([401, 403].includes(response.status) && user)
            logout()

        const error = (data && data.message) || response.statusText
        return Promise.reject(error)
    }

    return data
}

function authHeader(url) {
    // return auth header with basic auth credentials if user is logged in and request is to the api url
    const { user } = useAuthStore()
    const isLoggedIn = !!user
    const isApiUrl = url.startsWith(import.meta.env.VITE_API_URL)

    if (isLoggedIn && isApiUrl) 
       return { Authorization: `Bearer ${user.token}` }
    
    return {};
}