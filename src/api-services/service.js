const baseUrl = 'http://localhost:8080/api/v1';
const apiService = {
    callApiAsync: async (method, endpoint, data, token) => {
        let result = await fetch(baseUrl + endpoint, {
            method: method,
            body: data ? JSON.stringify(data) : null,
            // headers: token ? {
            //     'authorization': 'Bearer ' + token
            // } : null
        })

        return await result.json();
    }
}

export default apiService;