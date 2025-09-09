import { commonApi } from "./commonApi"
import { serverUrl } from "./serverUrl"

// export const addallservicesApi= async(reqBody)=>{
//     return await commonApi('POST',`${serverUrl}/addservices`,reqBody)
// }

export const getallservicesApi = async()=>{
return await commonApi('GET',`${serverUrl}/getservices`)
}