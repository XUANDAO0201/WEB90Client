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
    },

    updateAvatarAsync: async (url, userID) => {
        return await apiService.callApiAsync('PUT', '/users/update-avatar/' + userID + '?avatar=' + url);
    }
}

export default userService;