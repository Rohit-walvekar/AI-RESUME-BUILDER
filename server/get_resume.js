const check = async () => {
  const url = "https://ik.imagekit.io/bfhkkk4hg/bg-removed-1779251988981_ht7spBgLE.png";
  try {
    const res = await fetch(url);
    console.log("URL:", url);
    console.log("Status:", res.status);
    console.log("Content-Type:", res.headers.get("content-type"));
    console.log("Content-Length:", res.headers.get("content-length"));
  } catch (e) {
    console.error(url, "Error:", e.message);
  }
};
check();
