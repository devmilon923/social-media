import { baseApi } from "../baseApi";

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (data) => ({
        url: "/auth/login",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["auth"],
    }),

    register: builder.mutation({
      query: (data) => ({
        url: "/auth/register",
        method: "POST",
        headers: {
          "Content-Type": "multipart/formData",
        },
        body: data,
      }),
      invalidatesTags: [
        "auth",
        "friend",
        "posts",
        "reaction",
        "post",
        "people",
      ],
    }),

    getNewPeople: builder.query({
      query: ({ page = 1, limit = 10 }) => ({
        url: "/friend/get",
        method: "GET",
        params: { page, limit },
      }),
      providesTags: ["people"],
    }),
    getMFriends: builder.query({
      query: ({ page = 1, limit = 10, status }) => ({
        url: "/friend/myfriends",
        method: "GET",
        params: { page, limit, status },
      }),
      providesTags: ["friend"],
    }),
    sendRequest: builder.mutation({
      query: ({ id }) => ({
        url: `/friend/send/${id}`,
        method: "POST",
      }),
      invalidatesTags: ["people", "friend"],
    }),
    action: builder.mutation({
      query: ({ id, status }) => ({
        url: `/friend/action/${id}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["friend"],
    }),
  }),
});
export const {
  useLoginMutation,
  useRegisterMutation,
  useGetNewPeopleQuery,
  useGetMFriendsQuery,
  useSendRequestMutation,
  useActionMutation,
} = authApi;
