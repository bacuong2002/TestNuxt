export const useAppToast = () => {
  const toast = useToast()

  const success = (message: string) => {
    toast.add({
      title: 'Success',
      description: message,
      color: 'success',
      icon: 'i-heroicons-check-circle'
    })
  }

  const error = (message: string) => {
    toast.add({
      title: 'Error',
      description: message,
      color: 'error',
      icon: 'i-heroicons-x-circle'
    })
  }

  return { success, error }
}