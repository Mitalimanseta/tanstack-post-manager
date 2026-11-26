import { postApi } from "./api";

export async function getPostApiData() {
    const response = await postApi.get("post");
    return response.data;
}

export const createPost = async (newPostData) => {
    const response = await postApi.post('/post', newPostData);
    return response.data;
};

export async function updateApidata(id, updatedPostData) {
    const response = await postApi.put(`/post/${id}`, updatedPostData);
    return response.data;
}

export async function deletePostApi(id) {
    const response = await postApi.delete(`/post/${id}`);
    return response.data;
}