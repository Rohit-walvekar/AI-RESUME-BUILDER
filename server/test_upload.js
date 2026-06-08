const check = async () => {
  const url1 = "https://ik.imagekit.io/bfhkkk4hg/test-colon_wclMsbWNR.png";
  const url2 = "https://ik.imagekit.io/bfhkkk4hg/test-comma_Ip0C63kyf.png";
  for (const url of [url1, url2]) {
    try {
      const res = await fetch(url);
      console.log(url);
      console.log("Status:", res.status);
      console.log("Content-Type:", res.headers.get("content-type"));
      console.log("Content-Length:", res.headers.get("content-length"));
    } catch (e) {
      console.error(url, "Error:", e.message);
    }
  }
};
check();
