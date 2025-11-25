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

    addComment: builder.mutation({
      query: ({ id, text }) => ({
        url: `/post/comment/${id}`,
        method: "POST",
        body: { text },
      }),
      invalidatesTags: ["posts"],
    }),
    addReplies: builder.mutation({
      query: ({ post_id, text, comment_id }) => ({
        url: `/post/replies/${post_id}`,
        method: "POST",
        body: { text, comment_id },
      }),
      invalidatesTags: ["posts"],
    }),
    addReaction: builder.mutation({
      query: ({ target_id, type, react }) => ({
        url: `/post/reaction/${target_id}`,
        method: "POST",
        body: { react, type },
      }),
      invalidatesTags: ["posts"],
    }),
    getReaction: builder.mutation({
      query: ({ target_id, type }) => ({
        url: `/post/reaction-list/${target_id}`,
        method: "POST",
        body: { type },
      }),
    }),
  }),
});
export const {
  useCreatePostMutation,
  useFeedQuery,
  useAddCommentMutation,
  useAddRepliesMutation,
  useAddReactionMutation,
  useGetReactionMutation,
} = postApi;
