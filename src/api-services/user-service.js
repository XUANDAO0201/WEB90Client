import apiService from "./service"

const userService = {
    login: async (username, password) => {
        return await apiService.callApiAsync('POST', `/users/login?username=${username}&password=${password}`, {
            username,
            password
        })
    },
    register: async (user) => {
        return await apiService.callApiAsync('POST', '/users/register', user);
    }
}

export default userService;