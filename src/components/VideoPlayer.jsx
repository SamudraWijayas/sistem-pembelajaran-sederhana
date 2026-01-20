import ReactPlayer from 'react-player';

export default function VideoPlayer() {
  return (
    <div className="w-full h-screen bg-gray-900 flex justify-center items-center">
      <ReactPlayer url="/materi.mp4" controls />
    </div>
  );
}
