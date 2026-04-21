import { ToolType } from "@/lib/constants";
import { useEditorStore } from "@/store/useEditor";
import { Point } from "@/types";
import React, { useCallback, useEffect, useRef } from "react";

function ImageEditor() {
  const { image, selectedTool } = useEditorStore();
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvaskRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef<boolean>(false);
  const startPositionRef = useRef<Point>(null);

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx || !imgRef.current) return;

    ctx.clearRect(0, 0, canvasRef.current!.width, canvasRef.current!.height);
    ctx.drawImage(imgRef.current, 0, 0);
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
      // maskCanvaskRef.current = document.createElement("canvas");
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

    if (selectedTool === ToolType.BRUSH || ToolType.MOVE) {
      updateMask(pos, pos);
    }

    // console.log(e);
  };

  const updateMask = (start: Point, end: Point) => {
    if (!maskCanvaskRef.current) return;
    const ctx = maskCanvaskRef.current.getContext("2d");
    if (!ctx) return;

    ctx.lineWidth = 10;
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
    if (!isDrawingRef.current) return;
    const startPosition = startPositionRef.current;
    if (!startPosition) return;
    e.preventDefault();

    const currentPosition = getPointerPos(e);

    if (selectedTool === ToolType.BRUSH || ToolType.ERASER) {
      updateMask(startPosition, currentPosition);
      startPositionRef.current = currentPosition;
    }
  };

  const endDrawing = () => {
    isDrawingRef.current = false;

    // prepare the mask to be base64 (dataurl)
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

      <canvas ref={maskCanvaskRef} className="max-w-full max-h-full"></canvas>
      {/* <Image width={500} height={500} src={image as string} alt="" /> */}
    </div>
  );
}

export default ImageEditor;
