import axios from "axios";

const API_KEY = "wxyy954u7byrxu00s";
const BASE_URL = "https://techhk.aoscdn.com";

export const enhancedImageApi = async (file) => {
  try {
    const taksId = await uploadImage(file);

    const enhancedImageData = await polling(taksId);
    console.log(enhancedImageData);
    return enhancedImageData;
  } catch (error) {}
};

const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("image_file", file);

  const { data } = await axios.post(
    `${BASE_URL}/api/tasks/visual/scale`,
    formData,
    {
      headers: {
        "X-API-KEY": API_KEY,
      },
    },
  );
  
//   if (!data?data?.task_id){
//     throw new Error("Failed to upload image")
//   }

  const taskId = data.data.task_id
  return taskId
};

const fetchEnhancedImage = async (taskId) => {
    const {data} = await axios.get(`${BASE_URL}/api/tasks/visual/scale/${taskId}` , {
        headers: {
        "X-API-KEY": API_KEY,
      },
    })

    return data
};

const polling = async (taskId , retries = 0) => {
    const result = await fetchEnhancedImage(taskId)
    
    if (result.data.state === 4){
        console.log("Processing...")

        if (retries >= 10){
            throw new Error("Max retries reached. please try again later.")
        }

        await new Promise((resolve) => setTimeout(resolve , 2000))

        return polling(taskId , retries + 1)
    }

    return result.data.image

}


