const baseUrl = 'http://localhost:8080/api/v1';
const fileService = {
    uploadSingleFileAsync: async (file) => {
        let formData = new FormData();
        formData.append("file", file);

        let result = await fetch(baseUrl + '/files/upload', {
            method: 'POST',
            body: formData
        });

        return await result.json();
    }
}

export default fileService;