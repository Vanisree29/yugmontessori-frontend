import { api } from "./apiClient"; // your axios client
import axios from "axios";

export async function uploadImageToR2(file) {
  try {
    // 1. Ask backend for signed upload URL
    const { data } = await api.get("/api/common/signed-url", {
      params: {
        fileName: file.name,
        fileType: file.type,
      },
    });

    const { uploadUrl, publicUrl } = data;

    // 2. Upload the file directly to R2 (PUT)
    await axios.put(uploadUrl, file, {
      headers: {
        "Content-Type": file.type,
      },
    });

    // 3. Return the public URL
    return publicUrl;
  } catch (err) {
    console.error("R2 upload failed:", err);
    throw err;
  }
}
