async function recordScreen() {
  const stream = await navigator.mediaDevices.getDisplayMedia({
    video: true,
    audio: true
  });

  const recorder = new MediaRecorder(stream);
  const chunks = [];

  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) {
      chunks.push(e.data);
    }
  };

  recorder.start();

  setTimeout(() => recorder.stop(), 5000);

  recorder.onstop = () => {
    const blob = new Blob(chunks, { type: "video/webm" });

    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "screen-recording.webm";
    a.click();
  };
}

recordScreen();
