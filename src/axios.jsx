import axios from "axios";
import {baseURL} from '../src/constants/constants'

const instance = axios.create({
    baseUrl : baseURL
})

export default instance