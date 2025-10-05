import VideoViewer from "@/components/component/video-viewer";

export default function RegisterPage() {
  return (
    <div>
        <div className="flex flex-col items-center p-4">
          <h1 className="text-4xl font-semibold">Register Camera</h1>
          <div className="mt-8 w-full max-w-3xl pt-4 border-t">
            <div>
                {/* Video viewer component */}
                <VideoViewer />
            </div>
          </div>
        </div>
    </div>
  )
}
