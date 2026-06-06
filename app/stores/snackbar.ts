import { defineStore } from 'pinia';

interface Snackbar {
  show: boolean;
  message: string;
  color: string;
  timeout: number;
}

export const useSnackbarStore = defineStore('snackbar', () => {
  const snackbar = ref<Snackbar>({
    show: false,
    message: '',
    color: '',
    timeout: 3000,
  });

  const showSnackbar = (message: string, color: string = 'success') => {
    snackbar.value.show = true;
    snackbar.value.message = message;
    snackbar.value.color = color;
  };

  const hideSnackbar = () => {
    snackbar.value.show = false;
  };

  return {
    snackbar,
    showSnackbar,
    hideSnackbar,
  };
});
