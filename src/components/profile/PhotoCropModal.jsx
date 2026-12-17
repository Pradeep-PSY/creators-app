import { useEffect, useRef, useState } from "react";
import Button from "../ui/Button.jsx";
import Modal from "../ui/Modal.jsx";

const OUTPUT_SIZE = 400;
const APERTURE_RATIO = 0.76;

function getCoverScale(imageSize, stageSize) {
  if (!imageSize.width || !stageSize.width) {
    return 0;
  }

  return Math.max(
    stageSize.width / imageSize.width,
    stageSize.height / imageSize.height,
  );
}

function clampOffset(offset, imageSize, stageSize, zoom) {
  const scale = getCoverScale(imageSize, stageSize) * zoom;
  if (!scale) {
    return offset;
  }

  const aperture = Math.min(stageSize.width, stageSize.height) * APERTURE_RATIO;
  const maxX = Math.max(0, (imageSize.width * scale - aperture) / 2);
  const maxY = Math.max(0, (imageSize.height * scale - aperture) / 2);

  return {
    x: Math.max(-maxX, Math.min(maxX, offset.x)),
    y: Math.max(-maxY, Math.min(maxY, offset.y)),
  };
}

function createCroppedImage(image, stageSize, zoom, offset) {
  const canvas = document.createElement("canvas");
  canvas.width = OUTPUT_SIZE;
  canvas.height = OUTPUT_SIZE;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Could not create a canvas context for the photo crop.");
  }

  const scale =
    Math.max(
      stageSize.width / image.naturalWidth,
      stageSize.height / image.naturalHeight,
    ) * zoom;
  const diameter =
    Math.min(stageSize.width, stageSize.height) * APERTURE_RATIO;
  const imageLeft =
    (stageSize.width - image.naturalWidth * scale) / 2 + offset.x;
  const imageTop =
    (stageSize.height - image.naturalHeight * scale) / 2 + offset.y;
  const sourceSide = diameter / scale;
  const sourceX = ((stageSize.width - diameter) / 2 - imageLeft) / scale;
  const sourceY = ((stageSize.height - diameter) / 2 - imageTop) / scale;

  context.imageSmoothingQuality = "high";
  context.drawImage(
    image,
    sourceX,
    sourceY,
    sourceSide,
    sourceSide,
    0,
    0,
    OUTPUT_SIZE,
    OUTPUT_SIZE,
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("Could not export the cropped photo."));
      }
    }, "image/png");
  });
}

function ImageSizeIcon({ large = false }) {
  return (
    <svg
      aria-hidden="true"
      className={large ? "h-5 w-5" : "h-4 w-4"}
      fill="none"
      viewBox="0 0 20 20"
    >
      <rect
        height="13"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.4"
        width="15"
        x="2.5"
        y="3.5"
      />
      <circle cx="7" cy="8" r="1.25" fill="currentColor" />
      <path
        d="m4 14 4-3 2.5 2 2-1.5 3.5 2.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function CropViewport({
  imageRef,
  imageSize,
  imageStyle,
  onImageLoad,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  sourceUrl,
  stageRef,
}) {
  return (
    <div
      aria-label="Photo crop area. Drag the image to reposition it."
      className="relative mt-6 aspect-square w-full touch-none select-none overflow-hidden rounded-xl bg-black"
      onPointerCancel={onPointerUp}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      ref={stageRef}
      role="group"
    >
      <img
        alt="Photo being cropped"
        className="pointer-events-none absolute max-w-none"
        draggable={false}
        onLoad={(event) =>
          onImageLoad({
            width: event.currentTarget.naturalWidth,
            height: event.currentTarget.naturalHeight,
          })
        }
        ref={imageRef}
        src={sourceUrl}
        style={
          imageSize.width
            ? imageStyle
            : { visibility: "hidden" }
        }
      />
      <div
        aria-hidden="true"
        className="crop-aperture pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white"
      />
    </div>
  );
}

export default function PhotoCropModal({
  imageSrc,
  isSaving,
  onCancel,
  onSave,
}) {
  const stageRef = useRef(null);
  const imageRef = useRef(null);
  const dragRef = useRef(null);
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 });
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1.5);
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return undefined;
    }

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setStageSize({ width, height });
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setOffset((currentOffset) =>
      clampOffset(currentOffset, imageSize, stageSize, zoom),
    );
  }, [imageSize, stageSize, zoom]);

  const imageScale = getCoverScale(imageSize, stageSize) * zoom;
  const imageStyle = {
    width: imageSize.width * imageScale,
    height: imageSize.height * imageScale,
    left: `calc(50% + ${offset.x}px)`,
    top: `calc(50% + ${offset.y}px)`,
    transform: "translate(-50%, -50%)",
  };
  const canSave = Boolean(imageSize.width && stageSize.width && imageRef.current);

  function handlePointerDown(event) {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      clientX: event.clientX,
      clientY: event.clientY,
      offset,
    };
  }

  function handlePointerMove(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    setOffset(
      clampOffset(
        {
          x: drag.offset.x + event.clientX - drag.clientX,
          y: drag.offset.y + event.clientY - drag.clientY,
        },
        imageSize,
        stageSize,
        zoom,
      ),
    );
  }

  function handlePointerUp() {
    dragRef.current = null;
  }

  function handleZoomChange(event) {
    const nextZoom = Number(event.target.value);
    setZoom(nextZoom);
    setOffset((currentOffset) =>
      clampOffset(currentOffset, imageSize, stageSize, nextZoom),
    );
  }

  async function handleSave(event) {
    event.preventDefault();
    if (!canSave || isSaving || !imageRef.current) {
      return;
    }

    const croppedBlob = await createCroppedImage(
      imageRef.current,
      stageSize,
      zoom,
      offset,
    );
    await onSave(croppedBlob);
  }

  return (
    <Modal dismissible={false} labelledBy="photo-crop-title" size="profile">
      <div className="px-6 pb-7 pt-7 font-inter">
        <h1
          className="text-center text-2xl font-semibold leading-8 text-ink"
          id="photo-crop-title"
        >
          Crop your photo
        </h1>
        <p className="mt-2 text-center text-[15px] leading-5 text-ink-muted">
          For best results, use a PNG or JPG image at least 300 × 300px.
        </p>

        <CropViewport
          imageRef={imageRef}
          imageSize={imageSize}
          imageStyle={imageStyle}
          onImageLoad={setImageSize}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          sourceUrl={imageSrc}
          stageRef={stageRef}
        />

        <div className="mt-4 flex items-center gap-3 text-ink-muted">
          <ImageSizeIcon />
          <input
            aria-label="Zoom photo"
            className="crop-zoom-slider min-w-0 flex-1 focus-visible:outline-none"
            max="3"
            min="1"
            onChange={handleZoomChange}
            step="0.01"
            type="range"
            value={zoom}
          />
          <ImageSizeIcon large />
        </div>

        <form className="mt-6 grid grid-cols-2 gap-3" onSubmit={handleSave}>
          <Button
            className="h-10 !font-medium"
            disabled={isSaving}
            onClick={onCancel}
            type="button"
            variant="ghost"
          >
            Cancel
          </Button>
          <Button
            className="h-10 !font-medium"
            disabled={!canSave || isSaving}
            type="submit"
          >
            Save Photo
          </Button>
        </form>
      </div>
    </Modal>
  );
}
