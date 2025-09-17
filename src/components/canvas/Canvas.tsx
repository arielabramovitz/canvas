"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Stroke } from "@/util/types";
import { useCanvasStore } from "@/stores/canvasStore";

export default function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentColor = useCanvasStore((state) => state.currentColor);
  const pencilThickness = useCanvasStore((state) => state.pencilThickness);
  const eraserThickness = useCanvasStore((state) => state.eraserThickness);
  const currentTool = useCanvasStore((state) => state.currentTool);
  const strokes = useCanvasStore((state) => state.strokes);
  const addStroke = useCanvasStore((state) => state.addStroke);


  const [isDrawing, setIsDrawing] = useState(false);
  const [currStroke, setCurrStroke] = useState<Stroke|null>(null);

  const redrawCanvas = useCallback(() => {

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    strokes.forEach((stroke) => {
      if (stroke.points.length < 2) return;
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.thickness;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      stroke.points.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.stroke();
    });
  }, [strokes])


  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      redrawCanvas()
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [redrawCanvas, strokes]);

  const getPosition = (event: React.MouseEvent<Element, MouseEvent>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  const drawPoint = (x: number, y: number) => {
    if (!currStroke || currStroke.points.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;
    const lastPoint = currStroke.points[currStroke.points.length - 1];
    ctx.beginPath();
    const color = currentTool==="pencil" ? currentColor : "#ffffff"
    const thickness = currentTool==="pencil" ? pencilThickness : eraserThickness
    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.moveTo(lastPoint.x, lastPoint.y);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const onMouseDown = (event: React.MouseEvent<Element, MouseEvent>) => {
    setIsDrawing(true);
    const color = currentTool==="pencil" ? currentColor : "#ffffff";
    const thickness = currentTool==="pencil" ? pencilThickness : eraserThickness;
    const point = getPosition(event);
    setCurrStroke({
      points: [point],
      color: color,
      thickness: thickness,
    });
  };

  const onMouseLeave = (event: React.MouseEvent<Element, MouseEvent>) => {
    if (event.buttons === 1 && currStroke) {
      setIsDrawing(false);
      addStroke(currStroke);
    }
  }

  const onMouseMove = (event: React.MouseEvent<Element, MouseEvent>) => {
    if (!isDrawing || !currStroke) return;
    const point = getPosition(event);
    const newPoints = [...currStroke.points, point];
    const updatedStroke = { ...currStroke, points: newPoints };
    setCurrStroke(updatedStroke);
    drawPoint(point.x, point.y);
  };

  const onMouseUp = (event: React.MouseEvent<Element, MouseEvent>) => {
    setIsDrawing(false);
    addStroke(currStroke!);
  };

  const onMouseEnter = (event: React.MouseEvent<Element, MouseEvent>) => {
    if (event?.buttons === 1) {
      onMouseDown(event)
    }
  }

  return (
    <canvas
      className="flex-1 bg-white border-1 border-t-0 rounded-t-none border-black rounded-md shadow-md"
      ref={canvasRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
    />
  );
}
