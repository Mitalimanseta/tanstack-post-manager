import {useQuery ,useMutation , useQueryClient} from "@tanstack/react-query";
import { getPostApiData ,createPost,updateApidata,deletePostApi} from "../services/getpost";

export function useFatchPost() {
    return useQuery({
        queryKey: ['post'],
        queryFn: () => getPostApiData(),
    });
}

export function useCreatePost()
{
    const queryClient  =useQueryClient();
    
    return useMutation(
        {
            mutationFn:createPost,
            onSuccess:() =>
            {
                queryClient.invalidateQueries({queryKey:['post']})
            },
            onError:(error)=>
            {
                console.log("Some problem", error)
            }
        }
    );
}

export function useUpdatePost() {
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: ({ id, data }) => updateApidata(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['post'] });
        },
        onError: (error) => {
            console.error("Update problem", error);
        }
    });
}

export function useDeletePost() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id) => deletePostApi(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['post'] });
        }
    });
}