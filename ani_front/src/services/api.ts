import axios from './axios'

export const postDataForPredict = async (file: File | null, text: string) => {
  if (file) {
    const formData = new FormData()
    formData.append('file', file)

    const response = await axios.post(
      'http://localhost:8888/predict',
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    )
    return response
  } else {
    const response = await axios.post(
      'http://localhost:8888/predict',
      { text },
      { headers: { 'Content-Type': 'application/json' } }
    )
    return response
  }
}
