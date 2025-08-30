import { useState } from "react";

function App() {
  const [script, setScript] = useState("");
  const [videoUrl, setVideoUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateVideo = async () => {
    setLoading(true);
    const res = await fetch("/api/generate-video", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ script }),
    });
    const data = await res.json();
    setLoading(false);
    setVideoUrl(data.video_url);
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow rounded-xl">
      <h1 className="text-xl font-bold mb-4">🎥 Talk with AI Avatar</h1>
      <textarea
        value={script}
        onChange={(e) => setScript(e.target.value)}
        placeholder="Type a question or script..."
        className="w-full p-3 border rounded-xl"
      />
      <button
        onClick={generateVideo}
        disabled={loading}
        className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
      >
        {loading ? "Generating..." : "Send to Avatar"}
      </button>

      {videoUrl && (
        <div className="mt-6">
          <video
            controls
            autoPlay
            playsInline
            className="w-full rounded-xl shadow-lg"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        </div>
      )}
    </div>
  );
}

export default App;
