export const useApi = () => {
  const config = useRuntimeConfig();
  const token = useCookie('token');

  return $fetch.create({
    baseURL: config.public.apiURL,

    onRequest({ options }) {
      if (token.value) {
        options.headers.set('Authorization', `Bearer ${token.value}`);
      }
    },
  });
};
