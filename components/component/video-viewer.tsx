'use client'
import { use, useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js"

export default function VideoViewer() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [descriptorArray, setDescriptorArray] = useState<number[]>([]);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const loadModels = async () => {
            const MODEL_URL = '/models-face-api/';
            await Promise.all([
                faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
                faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
                faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL)
            ]);
            setReady(true);
        }
        loadModels();
    }, []);

    useEffect(() => {
        if (ready && videoRef.current) {
            navigator.mediaDevices
                .getUserMedia({ video: {} })
                .then(stream => {
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                    }
                });
        }
    }, [ready]);

    const handleVideoOnPlay = () => {
        const interval = setInterval(async () => {
            if (canvasRef.current && videoRef.current) {
                const detections = await faceapi
                    .detectAllFaces(videoRef.current, new faceapi.SsdMobilenetv1Options())
                    .withFaceLandmarks()
                    .withFaceDescriptors();
                const descriptor = detections[0].descriptor;
                const descriptorArray = Array.from(descriptor);
                setDescriptorArray(descriptorArray);
                const displaySize = {
                    width: videoRef.current.width,
                    height: videoRef.current.height
                };
                faceapi.matchDimensions(canvasRef.current, displaySize);

                const resizedDetections = faceapi.resizeResults(detections, displaySize);
                canvasRef.current.getContext('2d')?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
                faceapi.draw.drawDetections(canvasRef.current, resizedDetections);
                faceapi.draw.drawFaceLandmarks(canvasRef.current, resizedDetections);

                const ctx = canvasRef.current.getContext('2d');
                if (!ctx) return;

                // 1️⃣ Appliquer le flip horizontal
                ctx.save(); // sauvegarde l'état actuel du canvas
                ctx.scale(-1, 1); // inverser horizontalement
                ctx.translate(-canvasRef.current.width, 0); // décaler pour aligner

                // 2️⃣ Effacer le canvas
                ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

                // 3️⃣ Dessiner les détections
                faceapi.draw.drawDetections(canvasRef.current, resizedDetections);
                faceapi.draw.drawFaceLandmarks(canvasRef.current, resizedDetections);

                ctx.restore(); // restaurer l'état pour éviter les effets cumulés

            }
        }, 100);
        return () => clearInterval(interval);
    }
    return (
        <div className="flex flex-col items-center">
            <h3 className="text-xl font-semibold my-4">Detection faciale en cours...</h3>
            {!ready && <p>Loading models...</p>}
            <div className="relative">
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    onPlay={handleVideoOnPlay}
                    className="w-full max-w-md rounded-xl"
                />
                <canvas ref={canvasRef} className="absolute top-0 left-0" />
            </div>
            <div>
                <h4 className="text-lg font-medium mt-4">Descriptor Vector:</h4>
                <p className="text-sm break-words max-w-md">{descriptorArray.length > 0 ? descriptorArray.map(num => num.toFixed(2)).join(', ') : 'No face detected'}</p>
            </div>
        </div>
    )
}
