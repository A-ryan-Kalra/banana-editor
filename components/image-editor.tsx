import { ToolType } from "@/lib/constants";
import { useEditorStore } from "@/store/useEditor";
import { Point } from "@/types";
import NextImage from "next/image";
import React, { useCallback, useEffect, useRef } from "react";
import { Tool } from "./ai-elements/tool";

const MASK_WHITE_THRESHOLD = 10;

function ImageEditor() {
  const { image, selectedTool, brushSize, setMask, mask } = useEditorStore();
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvaskRef = useRef<HTMLCanvasElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef<boolean>(false);
  const startPositionRef = useRef<Point>(null);

  const draw = useCallback(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx || !imgRef.current) return;

    ctx.clearRect(0, 0, canvasRef.current!.width, canvasRef.current!.height);
    ctx.drawImage(imgRef.current, 0, 0);

    // copy mask to overlay canvas
    ctx.save();

    const overlayCanvas = overlayCanvasRef.current;
    if (!overlayCanvas || !maskCanvaskRef.current) return;

    const overlayCtx = overlayCanvas?.getContext("2d");
    if (!overlayCtx) return;

    overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas?.height);

    overlayCtx.drawImage(maskCanvaskRef.current, 0, 0);

    // Change white color to red (highlight)
    const imageData = overlayCtx.getImageData(
      0,
      0,
      overlayCanvas.width,
      overlayCanvas.height,
    );

    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
      // if white side
      if (data[i] > MASK_WHITE_THRESHOLD) {
        data[i] = 255; // red
        data[i + 1] = 0; // green
        data[i + 2] = 0; // blue
        data[i + 3] = 100; // alpha
      } else {
        // if black side
        data[i + 3] = 0; // full transparent
      }
    }

    overlayCtx.putImageData(imageData, 0, 0);
    ctx.drawImage(overlayCanvas, 0, 0);

    ctx.restore();
  }, []);

  useEffect(() => {
    if (!image) return;
    const img = new Image();
    img.src = image;

    img.onload = () => {
      imgRef.current = img;
      //initialie canvas
      canvasRef.current!.width = img.naturalWidth;
      canvasRef.current!.height = img.naturalHeight;

      //prepeate initial mask
      maskCanvaskRef.current = document.createElement("canvas");
      maskCanvaskRef.current.width = img.width;
      maskCanvaskRef.current.height = img.height;

      const maskCtx = maskCanvaskRef.current.getContext("2d");
      if (maskCtx) {
        maskCtx.fillStyle = "black";
        maskCtx.fillRect(
          0,
          0,
          maskCanvaskRef.current?.width,
          maskCanvaskRef.current.height,
        );
      }

      // create overlay canvas (temp)
      overlayCanvasRef.current = document.createElement("canvas");
      overlayCanvasRef.current.width = img.width;
      overlayCanvasRef.current.height = img.height;

      draw();
    };
  }, [image, draw]);

  const startDrawing = (e: React.PointerEvent) => {
    if (selectedTool === ToolType.MOVE) return;
    if (e.pointerType !== "mouse") return;

    isDrawingRef.current = true;

    e.preventDefault();
    const pos = getPointerPos(e);
    startPositionRef.current = pos;

    if (selectedTool === ToolType.BRUSH || selectedTool === ToolType.ERASER) {
      updateMask(pos, pos);
    }
  };

  const updateMask = (start: Point, end: Point) => {
    if (!maskCanvaskRef.current) return;
    const ctx = maskCanvaskRef.current.getContext("2d");
    if (!ctx) return;

    ctx.lineWidth = brushSize;
    ctx.strokeStyle = "white";
    ctx.fillStyle = "white";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (selectedTool === ToolType.ERASER) {
      ctx.strokeStyle = "black";
      ctx.fillStyle = "black";
    } else if (selectedTool === ToolType.BRUSH) {
      ctx.strokeStyle = "white";
      ctx.fillStyle = "white";
    }

    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  };

  const getPointerPos = (e: React.PointerEvent) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();

    const x = (e.clientX - rect.left) * (canvasRef.current.width / rect.width);
    const y = (e.clientY - rect.top) * (canvasRef.current.height / rect.height);
    return { x, y };
  };

  const startMoving = (e: React.PointerEvent) => {
    if (!isDrawingRef.current || !canvasRef.current) return;
    const startPosition = startPositionRef.current;
    if (!startPosition) return;
    e.preventDefault();

    const currentPosition = getPointerPos(e);

    if (selectedTool === ToolType.BRUSH || selectedTool === ToolType.ERASER) {
      updateMask(startPosition, currentPosition);
      startPositionRef.current = currentPosition;
      draw();
    } else if (selectedTool === ToolType.RECTANGLE) {
      draw();

      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.save();
        const w = currentPosition.x - startPosition.x;
        const h = currentPosition.y - startPosition.y;

        ctx.fillStyle = "rgba(255,0,0,0.4)";
        ctx.fillRect(startPosition.x, startPosition.y, w, h);

        ctx.restore();
      }
    }
  };

  const endDrawing = (e: React.PointerEvent) => {
    isDrawingRef.current = false;

    if (selectedTool === ToolType.RECTANGLE) {
      const endPos = getPointerPos(e);
      const startPos = startPositionRef.current;
      if (!startPos) return;

      const ctx = maskCanvaskRef.current?.getContext("2d");

      if (ctx) {
        ctx.fillStyle = "white";
        const w = endPos.x - startPos.x;
        const h = endPos.y - startPos.y;

        if (Math.abs(w) > 0 && Math.abs(h) > 0) {
          ctx.fillRect(startPos.x, startPos.y, w, h);
        }
      }
    }

    // prepare the mask to be base64 (dataurl)
    if (!maskCanvaskRef.current || selectedTool !== ToolType.BRUSH) return;
    const dataUrl = maskCanvaskRef.current.toDataURL("/image.png");
    setMask(dataUrl);
  };

  return (
    <div className="flex items-center flex-col justify-center w-full h-full">
      <canvas
        onPointerDown={startDrawing}
        onPointerMove={startMoving}
        onPointerUp={endDrawing}
        ref={canvasRef}
        className="max-w-full max-h-full"
      ></canvas>
      {/* <canvas ref={overlayCanvasRef} className="max-w-full max-h-full"></canvas> */}
      {/* <canvas ref={maskCanvaskRef} className="max-w-full max-h-full"></canvas> */}
      {/* <NextImage width={500} height={500} src={mask as string} alt="" /> */}
    </div>
  );
}

export default ImageEditor;
