import { baseApi } from "../baseApi";

const postApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createPost: builder.mutation({
      query: (formData) => ({
        url: "/post/create",
        method: "POST",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }),
      invalidatesTags: ["posts"],
    }),
    feed: builder.query({
      query: ({ page = 1, limit = 10 }) => ({
        url: "/post/feed",
        method: "GET",
        params: { page, limit },
      }),
      providesTags: ["posts"],
    }),
  }),
});
export const { useCreatePostMutation, useFeedQuery } = postApi;
