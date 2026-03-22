const uploadImageToCloudinary = async (file) => {
  if (!file) return null;
  const cloudName = ' duda01ehm '; // <-- thay bằng cloud name của bạn
  const uploadPreset = ' upload- '; // <-- thay bằng unsigned upload preset
  const url = `https://api.cloudinary.com/v1_1/${cloudName}/upload`;

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', uploadPreset);

  const res = await fetch(url, {
    method: 'POST',
    body: formData
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error('Image upload failed: ' + text);
  }

  const data = await res.json();
  return data.secure_url || data.url;
};

export default { uploadImageToCloudinary };
